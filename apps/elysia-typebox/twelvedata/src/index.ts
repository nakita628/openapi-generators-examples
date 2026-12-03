import { Elysia } from 'elysia'
import { ad } from './modules/ad'
import { add } from './modules/add'
import { adosc } from './modules/adosc'
import { adx } from './modules/adx'
import { adxr } from './modules/adxr'
import { analystRatings } from './modules/analystRatings'
import { apiUsage } from './modules/apiUsage'
import { apo } from './modules/apo'
import { aroon } from './modules/aroon'
import { aroonosc } from './modules/aroonosc'
import { atr } from './modules/atr'
import { avg } from './modules/avg'
import { avgprice } from './modules/avgprice'
import { balanceSheet } from './modules/balanceSheet'
import { batch } from './modules/batch'
import { bbands } from './modules/bbands'
import { beta } from './modules/beta'
import { bonds } from './modules/bonds'
import { bop } from './modules/bop'
import { cashFlow } from './modules/cashFlow'
import { cci } from './modules/cci'
import { ceil } from './modules/ceil'
import { cmo } from './modules/cmo'
import { commodities } from './modules/commodities'
import { coppock } from './modules/coppock'
import { correl } from './modules/correl'
import { countries } from './modules/countries'
import { crossListings } from './modules/crossListings'
import { crsi } from './modules/crsi'
import { cryptocurrencies } from './modules/cryptocurrencies'
import { cryptocurrencyExchanges } from './modules/cryptocurrencyExchanges'
import { currencyConversion } from './modules/currencyConversion'
import { dema } from './modules/dema'
import { directHolders } from './modules/directHolders'
import { div } from './modules/div'
import { dividends } from './modules/dividends'
import { dividendsCalendar } from './modules/dividendsCalendar'
import { dpo } from './modules/dpo'
import { dx } from './modules/dx'
import { earliestTimestamp } from './modules/earliestTimestamp'
import { earnings } from './modules/earnings'
import { earningsCalendar } from './modules/earningsCalendar'
import { earningsEstimate } from './modules/earningsEstimate'
import { edgarFilings } from './modules/edgarFilings'
import { ema } from './modules/ema'
import { eod } from './modules/eod'
import { epsRevisions } from './modules/epsRevisions'
import { epsTrend } from './modules/epsTrend'
import { etfs } from './modules/etfs'
import { exchangeRate } from './modules/exchangeRate'
import { exchangeSchedule } from './modules/exchangeSchedule'
import { exchanges } from './modules/exchanges'
import { exp } from './modules/exp'
import { floor } from './modules/floor'
import { forexPairs } from './modules/forexPairs'
import { fundHolders } from './modules/fundHolders'
import { funds } from './modules/funds'
import { growthEstimates } from './modules/growthEstimates'
import { heikinashicandles } from './modules/heikinashicandles'
import { hlc3 } from './modules/hlc3'
import { htDcperiod } from './modules/htDcperiod'
import { htDcphase } from './modules/htDcphase'
import { htPhasor } from './modules/htPhasor'
import { htSine } from './modules/htSine'
import { htTrendline } from './modules/htTrendline'
import { htTrendmode } from './modules/htTrendmode'
import { ichimoku } from './modules/ichimoku'
import { incomeStatement } from './modules/incomeStatement'
import { insiderTransactions } from './modules/insiderTransactions'
import { institutionalHolders } from './modules/institutionalHolders'
import { instrumentType } from './modules/instrumentType'
import { intervals } from './modules/intervals'
import { ipoCalendar } from './modules/ipoCalendar'
import { kama } from './modules/kama'
import { keltner } from './modules/keltner'
import { keyExecutives } from './modules/keyExecutives'
import { kst } from './modules/kst'
import { lastChange } from './modules/lastChange'
import { linearreg } from './modules/linearreg'
import { linearregangle } from './modules/linearregangle'
import { linearregintercept } from './modules/linearregintercept'
import { linearregslope } from './modules/linearregslope'
import { ln } from './modules/ln'
import { log10 } from './modules/log10'
import { logo } from './modules/logo'
import { ma } from './modules/ma'
import { macd } from './modules/macd'
import { macdSlope } from './modules/macdSlope'
import { macdext } from './modules/macdext'
import { mama } from './modules/mama'
import { marketCap } from './modules/marketCap'
import { marketMovers } from './modules/marketMovers'
import { marketState } from './modules/marketState'
import { max } from './modules/max'
import { maxindex } from './modules/maxindex'
import { mcginleyDynamic } from './modules/mcginleyDynamic'
import { medprice } from './modules/medprice'
import { mfi } from './modules/mfi'
import { midpoint } from './modules/midpoint'
import { midprice } from './modules/midprice'
import { min } from './modules/min'
import { minindex } from './modules/minindex'
import { minmax } from './modules/minmax'
import { minmaxindex } from './modules/minmaxindex'
import { minusDi } from './modules/minusDi'
import { minusDm } from './modules/minusDm'
import { mom } from './modules/mom'
import { moneyMarketFunds } from './modules/moneyMarketFunds'
import { mult } from './modules/mult'
import { mutualFunds } from './modules/mutualFunds'
import { natr } from './modules/natr'
import { obv } from './modules/obv'
import { percentB } from './modules/percentB'
import { pivotPointsHl } from './modules/pivotPointsHl'
import { plusDi } from './modules/plusDi'
import { plusDm } from './modules/plusDm'
import { ppo } from './modules/ppo'
import { pressReleases } from './modules/pressReleases'
import { price } from './modules/price'
import { priceTarget } from './modules/priceTarget'
import { profile } from './modules/profile'
import { quote } from './modules/quote'
import { recommendations } from './modules/recommendations'
import { revenueEstimate } from './modules/revenueEstimate'
import { roc } from './modules/roc'
import { rocp } from './modules/rocp'
import { rocr } from './modules/rocr'
import { rocr100 } from './modules/rocr100'
import { rsi } from './modules/rsi'
import { rvol } from './modules/rvol'
import { sanctions } from './modules/sanctions'
import { sar } from './modules/sar'
import { sarext } from './modules/sarext'
import { sma } from './modules/sma'
import { splits } from './modules/splits'
import { splitsCalendar } from './modules/splitsCalendar'
import { sqrt } from './modules/sqrt'
import { statistics } from './modules/statistics'
import { stddev } from './modules/stddev'
import { stoch } from './modules/stoch'
import { stochf } from './modules/stochf'
import { stochrsi } from './modules/stochrsi'
import { stocks } from './modules/stocks'
import { sub } from './modules/sub'
import { sum } from './modules/sum'
import { supertrend } from './modules/supertrend'
import { supertrendHeikinashicandles } from './modules/supertrendHeikinashicandles'
import { symbolSearch } from './modules/symbolSearch'
import { t3ma } from './modules/t3ma'
import { taxInfo } from './modules/taxInfo'
import { technicalIndicators } from './modules/technicalIndicators'
import { tema } from './modules/tema'
import { timeSeries } from './modules/timeSeries'
import { trange } from './modules/trange'
import { trima } from './modules/trima'
import { tsf } from './modules/tsf'
import { typprice } from './modules/typprice'
import { ultosc } from './modules/ultosc'
import { varModule } from './modules/var'
import { vwap } from './modules/vwap'
import { wclprice } from './modules/wclprice'
import { willr } from './modules/willr'
import { wma } from './modules/wma'

export const app = new Elysia()
  .use(ad)
  .use(add)
  .use(adosc)
  .use(adx)
  .use(adxr)
  .use(analystRatings)
  .use(apiUsage)
  .use(apo)
  .use(aroon)
  .use(aroonosc)
  .use(atr)
  .use(avg)
  .use(avgprice)
  .use(balanceSheet)
  .use(batch)
  .use(bbands)
  .use(beta)
  .use(bonds)
  .use(bop)
  .use(cashFlow)
  .use(cci)
  .use(ceil)
  .use(cmo)
  .use(commodities)
  .use(coppock)
  .use(correl)
  .use(countries)
  .use(crossListings)
  .use(crsi)
  .use(cryptocurrencies)
  .use(cryptocurrencyExchanges)
  .use(currencyConversion)
  .use(dema)
  .use(directHolders)
  .use(div)
  .use(dividends)
  .use(dividendsCalendar)
  .use(dpo)
  .use(dx)
  .use(earliestTimestamp)
  .use(earnings)
  .use(earningsCalendar)
  .use(earningsEstimate)
  .use(edgarFilings)
  .use(ema)
  .use(eod)
  .use(epsRevisions)
  .use(epsTrend)
  .use(etfs)
  .use(exchangeRate)
  .use(exchangeSchedule)
  .use(exchanges)
  .use(exp)
  .use(floor)
  .use(forexPairs)
  .use(fundHolders)
  .use(funds)
  .use(growthEstimates)
  .use(heikinashicandles)
  .use(hlc3)
  .use(htDcperiod)
  .use(htDcphase)
  .use(htPhasor)
  .use(htSine)
  .use(htTrendline)
  .use(htTrendmode)
  .use(ichimoku)
  .use(incomeStatement)
  .use(insiderTransactions)
  .use(institutionalHolders)
  .use(instrumentType)
  .use(intervals)
  .use(ipoCalendar)
  .use(kama)
  .use(keltner)
  .use(keyExecutives)
  .use(kst)
  .use(lastChange)
  .use(linearreg)
  .use(linearregangle)
  .use(linearregintercept)
  .use(linearregslope)
  .use(ln)
  .use(log10)
  .use(logo)
  .use(ma)
  .use(macd)
  .use(macdSlope)
  .use(macdext)
  .use(mama)
  .use(marketCap)
  .use(marketMovers)
  .use(marketState)
  .use(max)
  .use(maxindex)
  .use(mcginleyDynamic)
  .use(medprice)
  .use(mfi)
  .use(midpoint)
  .use(midprice)
  .use(min)
  .use(minindex)
  .use(minmax)
  .use(minmaxindex)
  .use(minusDi)
  .use(minusDm)
  .use(mom)
  .use(moneyMarketFunds)
  .use(mult)
  .use(mutualFunds)
  .use(natr)
  .use(obv)
  .use(percentB)
  .use(pivotPointsHl)
  .use(plusDi)
  .use(plusDm)
  .use(ppo)
  .use(pressReleases)
  .use(price)
  .use(priceTarget)
  .use(profile)
  .use(quote)
  .use(recommendations)
  .use(revenueEstimate)
  .use(roc)
  .use(rocp)
  .use(rocr)
  .use(rocr100)
  .use(rsi)
  .use(rvol)
  .use(sanctions)
  .use(sar)
  .use(sarext)
  .use(sma)
  .use(splits)
  .use(splitsCalendar)
  .use(sqrt)
  .use(statistics)
  .use(stddev)
  .use(stoch)
  .use(stochf)
  .use(stochrsi)
  .use(stocks)
  .use(sub)
  .use(sum)
  .use(supertrend)
  .use(supertrendHeikinashicandles)
  .use(symbolSearch)
  .use(t3ma)
  .use(taxInfo)
  .use(technicalIndicators)
  .use(tema)
  .use(timeSeries)
  .use(trange)
  .use(trima)
  .use(tsf)
  .use(typprice)
  .use(ultosc)
  .use(varModule)
  .use(vwap)
  .use(wclprice)
  .use(willr)
  .use(wma)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
