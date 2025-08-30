import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {

  const [length, setLength] = useState(8)
  const [isNumber, setIsNumber] = useState(false)
  const [isChar, setIsChar] = useState(false)
  const [password, setPassword] = useState("")
  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    let num = "0123456789"
    let char = "~!@#$%^&*()_-+=?.,<>/"
    if (isNumber) str += num
    if (isChar) str += char
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }
    setPassword(pass)
  }, [length, isNumber, isChar, setPassword])

  const passwordCopy = useCallback(() => {
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  }, [password])

  useEffect(() => {
    passwordGenerator()
  }, [length, isNumber, isChar, passwordGenerator])

  return (
    <>
      <div className="flex justify-center h-screen items-center">
        <div className='lg:w-2/3 w-3/4 bg-neutral-800 rounded-2xl flex flex-col gap-5 items-center lg:p-20 p-5'>
          <h1 className='text-blue-500 text-2xl font-semibold'>
            Password Generator
          </h1>
          <div className='flex w-full justify-center py-10'>
            <input
              className='text-white w-full bg-neutral-700 rounded-s-lg px-4 py-2'
              type="text"
              name="password"
              id="password"
              placeholder='Password'
              value={password}
              readOnly
              ref={passwordRef}
            />
            <button
              onClick={passwordCopy}
              className='text-white font-semibold transition-all duration-75 ease-in-out hover:bg-blue-700 cursor-pointer bg-blue-500 p-2 rounded-e-lg'
            >Copy</button>
          </div>
          <div className='flex gap-10 lg:flex-row flex-col font-semibold items-center w-full'>
            <div className="flex gap-5 text-white items-center lg:w-1/3 w-full justify-between">
              <label htmlFor="length">Length: {length}</label>
              <input
                type="range"
                name="length"
                id="length"
                className='cursor-pointer h-2 bg-gradient-to-r from-blue-200 to-blue-800 rounded-lg appearance-none'
                min={4}
                max={16}
                value={length}
                onChange={(e) => {
                  setLength(e.target.value)
                }}
              />
              <style jsx>{`
                  input[type=range]::-webkit-slider-thumb {
                  -webkit-appearance: none;
                  appearance: none;
                  height: 18px;
                  width: 18px;
                  border-radius: 50%;
                  background: #fff; /* Tailwind amber-500 */
                  border: 2px solid #fff; /* Tailwind amber-800 */
                  cursor: pointer;
                  box-shadow: 0 0 4px rgba(0, 0, 0, 0.4);
                  transition: background 0.2s;
                  }
                  input[type=range]::-webkit-slider-thumb:hover {
                  background: #fff; /* Tailwind amber-300 */
                  }
                `}</style>
            </div>
            <div className="flex gap-5 text-white lg:w-fit w-full justify-between ">
              <label htmlFor="number" className='cursor-pointer'>Number: {isNumber}</label>
              <input
                type="checkbox"
                name="number"
                id="number"
                className='cursor-pointer'
                value={isNumber}
                onChange={() => {
                  setIsNumber((prev) => !prev)
                }}
              />
            </div>
            <div className="flex gap-5 text-white lg:w-fit w-full justify-between ">
              <label htmlFor="character" className='cursor-pointer'>Character: {isChar}</label>
              <input
                type="checkbox"
                name="character"
                id="character"
                className='cursor-pointer'
                value={isChar}
                onChange={() => {
                  setIsChar((prev) => !prev)
                }}
              />
            </div>

          </div>
        </div>
      </div>

    </>
  )
}

export default App
