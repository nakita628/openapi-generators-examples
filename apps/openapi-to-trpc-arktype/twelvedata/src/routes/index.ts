import { initTRPC } from '@trpc/server'
import { adRouter } from './ad'
import { addRouter } from './add'
import { adoscRouter } from './adosc'
import { adxRouter } from './adx'
import { adxrRouter } from './adxr'
import { analystRatingsRouter } from './analyst-ratings'
import { apiUsageRouter } from './api-usage'
import { apoRouter } from './apo'
import { aroonRouter } from './aroon'
import { aroonoscRouter } from './aroonosc'
import { atrRouter } from './atr'
import { avgRouter } from './avg'
import { avgpriceRouter } from './avgprice'
import { balanceSheetRouter } from './balance-sheet'
import { batchRouter } from './batch'
import { bbandsRouter } from './bbands'
import { betaRouter } from './beta'
import { bondsRouter } from './bonds'
import { bopRouter } from './bop'
import { cashFlowRouter } from './cash-flow'
import { cciRouter } from './cci'
import { ceilRouter } from './ceil'
import { cmoRouter } from './cmo'
import { commoditiesRouter } from './commodities'
import { coppockRouter } from './coppock'
import { correlRouter } from './correl'
import { countriesRouter } from './countries'
import { crossListingsRouter } from './cross-listings'
import { crsiRouter } from './crsi'
import { cryptocurrenciesRouter } from './cryptocurrencies'
import { cryptocurrencyExchangesRouter } from './cryptocurrency-exchanges'
import { currencyConversionRouter } from './currency-conversion'
import { demaRouter } from './dema'
import { directHoldersRouter } from './direct-holders'
import { divRouter } from './div'
import { dividendsRouter } from './dividends'
import { dividendsCalendarRouter } from './dividends-calendar'
import { dpoRouter } from './dpo'
import { dxRouter } from './dx'
import { earliestTimestampRouter } from './earliest-timestamp'
import { earningsRouter } from './earnings'
import { earningsCalendarRouter } from './earnings-calendar'
import { earningsEstimateRouter } from './earnings-estimate'
import { edgarFilingsRouter } from './edgar-filings'
import { emaRouter } from './ema'
import { eodRouter } from './eod'
import { epsRevisionsRouter } from './eps-revisions'
import { epsTrendRouter } from './eps-trend'
import { etfsRouter } from './etfs'
import { exchangeRateRouter } from './exchange-rate'
import { exchangeScheduleRouter } from './exchange-schedule'
import { exchangesRouter } from './exchanges'
import { expRouter } from './exp'
import { floorRouter } from './floor'
import { forexPairsRouter } from './forex-pairs'
import { fundHoldersRouter } from './fund-holders'
import { fundsRouter } from './funds'
import { growthEstimatesRouter } from './growth-estimates'
import { heikinashicandlesRouter } from './heikinashicandles'
import { hlc3Router } from './hlc3'
import { htDcperiodRouter } from './ht-dcperiod'
import { htDcphaseRouter } from './ht-dcphase'
import { htPhasorRouter } from './ht-phasor'
import { htSineRouter } from './ht-sine'
import { htTrendlineRouter } from './ht-trendline'
import { htTrendmodeRouter } from './ht-trendmode'
import { ichimokuRouter } from './ichimoku'
import { incomeStatementRouter } from './income-statement'
import { insiderTransactionsRouter } from './insider-transactions'
import { institutionalHoldersRouter } from './institutional-holders'
import { instrumentTypeRouter } from './instrument-type'
import { intervalsRouter } from './intervals'
import { ipoCalendarRouter } from './ipo-calendar'
import { kamaRouter } from './kama'
import { keltnerRouter } from './keltner'
import { keyExecutivesRouter } from './key-executives'
import { kstRouter } from './kst'
import { lastChangeRouter } from './last-change'
import { linearregRouter } from './linearreg'
import { linearregangleRouter } from './linearregangle'
import { linearreginterceptRouter } from './linearregintercept'
import { linearregslopeRouter } from './linearregslope'
import { lnRouter } from './ln'
import { log10Router } from './log10'
import { logoRouter } from './logo'
import { maRouter } from './ma'
import { macdRouter } from './macd'
import { macdSlopeRouter } from './macd-slope'
import { macdextRouter } from './macdext'
import { mamaRouter } from './mama'
import { marketCapRouter } from './market-cap'
import { marketMoversRouter } from './market-movers'
import { marketStateRouter } from './market-state'
import { maxRouter } from './max'
import { maxindexRouter } from './maxindex'
import { mcginleyDynamicRouter } from './mcginley-dynamic'
import { medpriceRouter } from './medprice'
import { mfiRouter } from './mfi'
import { midpointRouter } from './midpoint'
import { midpriceRouter } from './midprice'
import { minRouter } from './min'
import { minindexRouter } from './minindex'
import { minmaxRouter } from './minmax'
import { minmaxindexRouter } from './minmaxindex'
import { minusDiRouter } from './minus-di'
import { minusDmRouter } from './minus-dm'
import { momRouter } from './mom'
import { moneyMarketFundsRouter } from './money-market-funds'
import { multRouter } from './mult'
import { mutualFundsRouter } from './mutual-funds'
import { natrRouter } from './natr'
import { obvRouter } from './obv'
import { percentBRouter } from './percent-b'
import { pivotPointsHlRouter } from './pivot-points-hl'
import { plusDiRouter } from './plus-di'
import { plusDmRouter } from './plus-dm'
import { ppoRouter } from './ppo'
import { pressReleasesRouter } from './press-releases'
import { priceRouter } from './price'
import { priceTargetRouter } from './price-target'
import { profileRouter } from './profile'
import { quoteRouter } from './quote'
import { recommendationsRouter } from './recommendations'
import { revenueEstimateRouter } from './revenue-estimate'
import { rocRouter } from './roc'
import { rocpRouter } from './rocp'
import { rocrRouter } from './rocr'
import { rocr100Router } from './rocr100'
import { rsiRouter } from './rsi'
import { rvolRouter } from './rvol'
import { sanctionsRouter } from './sanctions'
import { sarRouter } from './sar'
import { sarextRouter } from './sarext'
import { smaRouter } from './sma'
import { splitsRouter } from './splits'
import { splitsCalendarRouter } from './splits-calendar'
import { sqrtRouter } from './sqrt'
import { statisticsRouter } from './statistics'
import { stddevRouter } from './stddev'
import { stochRouter } from './stoch'
import { stochfRouter } from './stochf'
import { stochrsiRouter } from './stochrsi'
import { stocksRouter } from './stocks'
import { subRouter } from './sub'
import { sumRouter } from './sum'
import { supertrendRouter } from './supertrend'
import { supertrendHeikinashicandlesRouter } from './supertrend-heikinashicandles'
import { symbolSearchRouter } from './symbol-search'
import { t3maRouter } from './t3ma'
import { taxInfoRouter } from './tax-info'
import { technicalIndicatorsRouter } from './technical-indicators'
import { temaRouter } from './tema'
import { timeSeriesRouter } from './time-series'
import { trangeRouter } from './trange'
import { trimaRouter } from './trima'
import { tsfRouter } from './tsf'
import { typpriceRouter } from './typprice'
import { ultoscRouter } from './ultosc'
import { varRouter } from './var'
import { vwapRouter } from './vwap'
import { wclpriceRouter } from './wclprice'
import { willrRouter } from './willr'
import { wmaRouter } from './wma'

const t = initTRPC.create()

export const appRouter = t.router({
  ad: adRouter,
  add: addRouter,
  adosc: adoscRouter,
  adx: adxRouter,
  adxr: adxrRouter,
  analystRatings: analystRatingsRouter,
  apiUsage: apiUsageRouter,
  apo: apoRouter,
  aroon: aroonRouter,
  aroonosc: aroonoscRouter,
  atr: atrRouter,
  avg: avgRouter,
  avgprice: avgpriceRouter,
  balanceSheet: balanceSheetRouter,
  batch: batchRouter,
  bbands: bbandsRouter,
  beta: betaRouter,
  bonds: bondsRouter,
  bop: bopRouter,
  cashFlow: cashFlowRouter,
  cci: cciRouter,
  ceil: ceilRouter,
  cmo: cmoRouter,
  commodities: commoditiesRouter,
  coppock: coppockRouter,
  correl: correlRouter,
  countries: countriesRouter,
  crossListings: crossListingsRouter,
  crsi: crsiRouter,
  cryptocurrencies: cryptocurrenciesRouter,
  cryptocurrencyExchanges: cryptocurrencyExchangesRouter,
  currencyConversion: currencyConversionRouter,
  dema: demaRouter,
  directHolders: directHoldersRouter,
  div: divRouter,
  dividends: dividendsRouter,
  dividendsCalendar: dividendsCalendarRouter,
  dpo: dpoRouter,
  dx: dxRouter,
  earliestTimestamp: earliestTimestampRouter,
  earnings: earningsRouter,
  earningsCalendar: earningsCalendarRouter,
  earningsEstimate: earningsEstimateRouter,
  edgarFilings: edgarFilingsRouter,
  ema: emaRouter,
  eod: eodRouter,
  epsRevisions: epsRevisionsRouter,
  epsTrend: epsTrendRouter,
  etfs: etfsRouter,
  exchangeRate: exchangeRateRouter,
  exchangeSchedule: exchangeScheduleRouter,
  exchanges: exchangesRouter,
  exp: expRouter,
  floor: floorRouter,
  forexPairs: forexPairsRouter,
  fundHolders: fundHoldersRouter,
  funds: fundsRouter,
  growthEstimates: growthEstimatesRouter,
  heikinashicandles: heikinashicandlesRouter,
  hlc3: hlc3Router,
  htDcperiod: htDcperiodRouter,
  htDcphase: htDcphaseRouter,
  htPhasor: htPhasorRouter,
  htSine: htSineRouter,
  htTrendline: htTrendlineRouter,
  htTrendmode: htTrendmodeRouter,
  ichimoku: ichimokuRouter,
  incomeStatement: incomeStatementRouter,
  insiderTransactions: insiderTransactionsRouter,
  institutionalHolders: institutionalHoldersRouter,
  instrumentType: instrumentTypeRouter,
  intervals: intervalsRouter,
  ipoCalendar: ipoCalendarRouter,
  kama: kamaRouter,
  keltner: keltnerRouter,
  keyExecutives: keyExecutivesRouter,
  kst: kstRouter,
  lastChange: lastChangeRouter,
  linearreg: linearregRouter,
  linearregangle: linearregangleRouter,
  linearregintercept: linearreginterceptRouter,
  linearregslope: linearregslopeRouter,
  ln: lnRouter,
  log10: log10Router,
  logo: logoRouter,
  ma: maRouter,
  macd: macdRouter,
  macdSlope: macdSlopeRouter,
  macdext: macdextRouter,
  mama: mamaRouter,
  marketCap: marketCapRouter,
  marketMovers: marketMoversRouter,
  marketState: marketStateRouter,
  max: maxRouter,
  maxindex: maxindexRouter,
  mcginleyDynamic: mcginleyDynamicRouter,
  medprice: medpriceRouter,
  mfi: mfiRouter,
  midpoint: midpointRouter,
  midprice: midpriceRouter,
  min: minRouter,
  minindex: minindexRouter,
  minmax: minmaxRouter,
  minmaxindex: minmaxindexRouter,
  minusDi: minusDiRouter,
  minusDm: minusDmRouter,
  mom: momRouter,
  moneyMarketFunds: moneyMarketFundsRouter,
  mult: multRouter,
  mutualFunds: mutualFundsRouter,
  natr: natrRouter,
  obv: obvRouter,
  percentB: percentBRouter,
  pivotPointsHl: pivotPointsHlRouter,
  plusDi: plusDiRouter,
  plusDm: plusDmRouter,
  ppo: ppoRouter,
  pressReleases: pressReleasesRouter,
  price: priceRouter,
  priceTarget: priceTargetRouter,
  profile: profileRouter,
  quote: quoteRouter,
  recommendations: recommendationsRouter,
  revenueEstimate: revenueEstimateRouter,
  roc: rocRouter,
  rocp: rocpRouter,
  rocr: rocrRouter,
  rocr100: rocr100Router,
  rsi: rsiRouter,
  rvol: rvolRouter,
  sanctions: sanctionsRouter,
  sar: sarRouter,
  sarext: sarextRouter,
  sma: smaRouter,
  splits: splitsRouter,
  splitsCalendar: splitsCalendarRouter,
  sqrt: sqrtRouter,
  statistics: statisticsRouter,
  stddev: stddevRouter,
  stoch: stochRouter,
  stochf: stochfRouter,
  stochrsi: stochrsiRouter,
  stocks: stocksRouter,
  sub: subRouter,
  sum: sumRouter,
  supertrend: supertrendRouter,
  supertrendHeikinashicandles: supertrendHeikinashicandlesRouter,
  symbolSearch: symbolSearchRouter,
  t3ma: t3maRouter,
  taxInfo: taxInfoRouter,
  technicalIndicators: technicalIndicatorsRouter,
  tema: temaRouter,
  timeSeries: timeSeriesRouter,
  trange: trangeRouter,
  trima: trimaRouter,
  tsf: tsfRouter,
  typprice: typpriceRouter,
  ultosc: ultoscRouter,
  var: varRouter,
  vwap: vwapRouter,
  wclprice: wclpriceRouter,
  willr: willrRouter,
  wma: wmaRouter,
})
