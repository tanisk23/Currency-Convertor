
import { useState } from 'react'
import { InputBox } from './Component'
import useCurrencyInfo from './hooks/useCurrencyInfo'
import './App.css'

function App() {

  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState("usd")
  const [to, setTo] = useState("inr")
  const [convertedAmount, setConvertedAmount] = useState(0)

  const currencyInfo = useCurrencyInfo(from)

  const options = Object.keys(currencyInfo)

  const swap = () => {
    setFrom(to)
    setTo(from)
    setConvertedAmount(amount)
    setAmount(convertedAmount)
  }

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to])
  }

  return (
    <div
      className="app-container"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1744324893003-b6845f7db8ff?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D')`,
      }}
    >
      <div className="main-wrapper">
        <div className="converter-box">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              convert()
            }}
          >

            <div className="input-group">
              <InputBox
                label="From"
                amount={amount}
                currencyOptions={options}
                onCurrencyChange={(currency) => setFrom(currency)}
                selectCurrency={from}
                onAmountChange={(amount) => setAmount(amount)}
              />
            </div>

            <div className="swap-container">
              <button
                type="button"
                className="swap-button"
                onClick={swap}
              >
                Swap
              </button>
            </div>

            <div className="input-group to-group">
              <InputBox
                label="To"
                amount={convertedAmount}
                currencyOptions={options}
                onCurrencyChange={(currency) => setTo(currency)}
                selectCurrency={to}
                amountDisable
              />
            </div>

            <button type="submit" className="convert-button">
              Convert {from.toUpperCase()} to {to.toUpperCase()}
            </button>

          </form>

        </div>c
      </div>
    </div>
  )
}

export default App
