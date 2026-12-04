import { useState, useEffect} from 'react'
import 'bootstrap/dist/css/bootstrap.css'

const STORAGE_KEY = 'stopwatch'

const readInitialState = () => {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
  if(saved){
    console.log(`Przywrócono: ${saved.seconds} s, okrążeń: ${saved.laps.length}`)
  }
  return saved
}

function App() {

  const [initialState] = useState(readInitialState)
  const [seconds, setSeconds] = useState(initialState?.seconds ?? 0)
  const [running, setRunning] = useState(false)
  const [laps, setLaps] = useState(initialState?.laps ?? [])

  useEffect( () => {
    if(!running) return undefined
    const intervalId = setInterval(() => setSeconds((value) => value + 1), 1000)
    return () => clearInterval(intervalId)
  }, [running])

  const saveState = (nextSeconds, nextLaps) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({seconds: nextSeconds, laps: nextLaps}))
  }

  const handleStop = () => {
    setRunning(false)
    saveState(seconds, laps)
  }

  const handleLap = () => {
    const nextLap = [...laps, seconds]
    setLaps(nextLap)
    console.log(nextLap)
    saveState(seconds, nextLap)
  }

  const handleReset = () => {
    setSeconds(0)
    setLaps([])
    console.log([])
    saveState(0, [])
  }

  const handleClear = () => {
    localStorage.removeItem(STORAGE_KEY)
    setSeconds(0)
    setLaps([])
    console.log('Pamięć wyczyszczona')
  }
  

  return (
    <div className='m-4'>
        <h2>Stoper</h2>
        <h1 className='fw-light'>{seconds} s</h1>
        <div className="btn-group" role="group">
          <button type="button" className="btn btn-success" onClick={() => setRunning(true)} disabled={running}>Start</button>
          <button type="button" className="btn btn-danger" disabled={!running} onClick={() => handleStop()}>Stop</button>
          <button type="button" className="btn btn-secondary" onClick={() => handleReset()}>Reset</button>
          <button type="button" className="btn btn-info" disabled={!running} onClick={() => handleLap()}>Okrążenie</button>
        </div>
        <br></br><button type="button" className="btn btn-outline-danger mt-3" onClick={() => handleClear()}>Wyczyść pamięć</button>
       <ol>
        {laps.map( (lap, index) => (
          <li key={index}>{lap} s</li>
        ))}
       </ol>
    </div>
  )
}

export default App
