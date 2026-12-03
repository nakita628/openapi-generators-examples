import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getAdKey() {
  return ['ad'] as const
}

export function getAddKey() {
  return ['add'] as const
}

export function getAdoscKey() {
  return ['adosc'] as const
}

export function getAdxKey() {
  return ['adx'] as const
}

export function getAdxrKey() {
  return ['adxr'] as const
}

export function getAnalystRatingsKey() {
  return ['analyst_ratings'] as const
}

export function getApiUsageKey() {
  return ['api_usage'] as const
}

export function getApoKey() {
  return ['apo'] as const
}

export function getAroonKey() {
  return ['aroon'] as const
}

export function getAroonoscKey() {
  return ['aroonosc'] as const
}

export function getAtrKey() {
  return ['atr'] as const
}

export function getAvgKey() {
  return ['avg'] as const
}

export function getAvgpriceKey() {
  return ['avgprice'] as const
}

export function getBalanceSheetKey() {
  return ['balance_sheet'] as const
}

export function getBatchKey() {
  return ['batch'] as const
}

export function getBbandsKey() {
  return ['bbands'] as const
}

export function getBetaKey() {
  return ['beta'] as const
}

export function getBondsKey() {
  return ['bonds'] as const
}

export function getBopKey() {
  return ['bop'] as const
}

export function getCashFlowKey() {
  return ['cash_flow'] as const
}

export function getCciKey() {
  return ['cci'] as const
}

export function getCeilKey() {
  return ['ceil'] as const
}

export function getCmoKey() {
  return ['cmo'] as const
}

export function getCommoditiesKey() {
  return ['commodities'] as const
}

export function getCoppockKey() {
  return ['coppock'] as const
}

export function getCorrelKey() {
  return ['correl'] as const
}

export function getCountriesKey() {
  return ['countries'] as const
}

export function getCrossListingsKey() {
  return ['cross_listings'] as const
}

export function getCrsiKey() {
  return ['crsi'] as const
}

export function getCryptocurrenciesKey() {
  return ['cryptocurrencies'] as const
}

export function getCryptocurrencyExchangesKey() {
  return ['cryptocurrency_exchanges'] as const
}

export function getCurrencyConversionKey() {
  return ['currency_conversion'] as const
}

export function getDemaKey() {
  return ['dema'] as const
}

export function getDirectHoldersKey() {
  return ['direct_holders'] as const
}

export function getDivKey() {
  return ['div'] as const
}

export function getDividendsKey() {
  return ['dividends'] as const
}

export function getDividendsCalendarKey() {
  return ['dividends_calendar'] as const
}

export function getDpoKey() {
  return ['dpo'] as const
}

export function getDxKey() {
  return ['dx'] as const
}

export function getEarliestTimestampKey() {
  return ['earliest_timestamp'] as const
}

export function getEarningsKey() {
  return ['earnings'] as const
}

export function getEarningsCalendarKey() {
  return ['earnings_calendar'] as const
}

export function getEarningsEstimateKey() {
  return ['earnings_estimate'] as const
}

export function getEdgarFilingsKey() {
  return ['edgar_filings'] as const
}

export function getEmaKey() {
  return ['ema'] as const
}

export function getEodKey() {
  return ['eod'] as const
}

export function getEpsRevisionsKey() {
  return ['eps_revisions'] as const
}

export function getEpsTrendKey() {
  return ['eps_trend'] as const
}

export function getEtfsKey() {
  return ['etfs'] as const
}

export function getExchangeRateKey() {
  return ['exchange_rate'] as const
}

export function getExchangeScheduleKey() {
  return ['exchange_schedule'] as const
}

export function getExchangesKey() {
  return ['exchanges'] as const
}

export function getExpKey() {
  return ['exp'] as const
}

export function getFloorKey() {
  return ['floor'] as const
}

export function getForexPairsKey() {
  return ['forex_pairs'] as const
}

export function getFundHoldersKey() {
  return ['fund_holders'] as const
}

export function getFundsKey() {
  return ['funds'] as const
}

export function getGrowthEstimatesKey() {
  return ['growth_estimates'] as const
}

export function getHeikinashicandlesKey() {
  return ['heikinashicandles'] as const
}

export function getHlc3Key() {
  return ['hlc3'] as const
}

export function getHtDcperiodKey() {
  return ['ht_dcperiod'] as const
}

export function getHtDcphaseKey() {
  return ['ht_dcphase'] as const
}

export function getHtPhasorKey() {
  return ['ht_phasor'] as const
}

export function getHtSineKey() {
  return ['ht_sine'] as const
}

export function getHtTrendlineKey() {
  return ['ht_trendline'] as const
}

export function getHtTrendmodeKey() {
  return ['ht_trendmode'] as const
}

export function getIchimokuKey() {
  return ['ichimoku'] as const
}

export function getIncomeStatementKey() {
  return ['income_statement'] as const
}

export function getInsiderTransactionsKey() {
  return ['insider_transactions'] as const
}

export function getInstitutionalHoldersKey() {
  return ['institutional_holders'] as const
}

export function getInstrumentTypeKey() {
  return ['instrument_type'] as const
}

export function getIntervalsKey() {
  return ['intervals'] as const
}

export function getIpoCalendarKey() {
  return ['ipo_calendar'] as const
}

export function getKamaKey() {
  return ['kama'] as const
}

export function getKeltnerKey() {
  return ['keltner'] as const
}

export function getKeyExecutivesKey() {
  return ['key_executives'] as const
}

export function getKstKey() {
  return ['kst'] as const
}

export function getLastChangeKey() {
  return ['last_change'] as const
}

export function getLinearregKey() {
  return ['linearreg'] as const
}

export function getLinearregangleKey() {
  return ['linearregangle'] as const
}

export function getLinearreginterceptKey() {
  return ['linearregintercept'] as const
}

export function getLinearregslopeKey() {
  return ['linearregslope'] as const
}

export function getLnKey() {
  return ['ln'] as const
}

export function getLog10Key() {
  return ['log10'] as const
}

export function getLogoKey() {
  return ['logo'] as const
}

export function getMaKey() {
  return ['ma'] as const
}

export function getMacdKey() {
  return ['macd'] as const
}

export function getMacdSlopeKey() {
  return ['macd_slope'] as const
}

export function getMacdextKey() {
  return ['macdext'] as const
}

export function getMamaKey() {
  return ['mama'] as const
}

export function getMarketCapKey() {
  return ['market_cap'] as const
}

export function getMarketMoversKey() {
  return ['market_movers'] as const
}

export function getMarketStateKey() {
  return ['market_state'] as const
}

export function getMaxKey() {
  return ['max'] as const
}

export function getMaxindexKey() {
  return ['maxindex'] as const
}

export function getMcginleyDynamicKey() {
  return ['mcginley_dynamic'] as const
}

export function getMedpriceKey() {
  return ['medprice'] as const
}

export function getMfiKey() {
  return ['mfi'] as const
}

export function getMidpointKey() {
  return ['midpoint'] as const
}

export function getMidpriceKey() {
  return ['midprice'] as const
}

export function getMinKey() {
  return ['min'] as const
}

export function getMinindexKey() {
  return ['minindex'] as const
}

export function getMinmaxKey() {
  return ['minmax'] as const
}

export function getMinmaxindexKey() {
  return ['minmaxindex'] as const
}

export function getMinusDiKey() {
  return ['minus_di'] as const
}

export function getMinusDmKey() {
  return ['minus_dm'] as const
}

export function getMomKey() {
  return ['mom'] as const
}

export function getMoneyMarketFundsKey() {
  return ['money_market_funds'] as const
}

export function getMultKey() {
  return ['mult'] as const
}

export function getMutualFundsKey() {
  return ['mutual_funds'] as const
}

export function getNatrKey() {
  return ['natr'] as const
}

export function getObvKey() {
  return ['obv'] as const
}

export function getPercentBKey() {
  return ['percent_b'] as const
}

export function getPivotPointsHlKey() {
  return ['pivot_points_hl'] as const
}

export function getPlusDiKey() {
  return ['plus_di'] as const
}

export function getPlusDmKey() {
  return ['plus_dm'] as const
}

export function getPpoKey() {
  return ['ppo'] as const
}

export function getPressReleasesKey() {
  return ['press_releases'] as const
}

export function getPriceKey() {
  return ['price'] as const
}

export function getPriceTargetKey() {
  return ['price_target'] as const
}

export function getProfileKey() {
  return ['profile'] as const
}

export function getQuoteKey() {
  return ['quote'] as const
}

export function getRecommendationsKey() {
  return ['recommendations'] as const
}

export function getRevenueEstimateKey() {
  return ['revenue_estimate'] as const
}

export function getRocKey() {
  return ['roc'] as const
}

export function getRocpKey() {
  return ['rocp'] as const
}

export function getRocrKey() {
  return ['rocr'] as const
}

export function getRocr100Key() {
  return ['rocr100'] as const
}

export function getRsiKey() {
  return ['rsi'] as const
}

export function getRvolKey() {
  return ['rvol'] as const
}

export function getSanctionsKey() {
  return ['sanctions'] as const
}

export function getSarKey() {
  return ['sar'] as const
}

export function getSarextKey() {
  return ['sarext'] as const
}

export function getSmaKey() {
  return ['sma'] as const
}

export function getSplitsKey() {
  return ['splits'] as const
}

export function getSplitsCalendarKey() {
  return ['splits_calendar'] as const
}

export function getSqrtKey() {
  return ['sqrt'] as const
}

export function getStatisticsKey() {
  return ['statistics'] as const
}

export function getStddevKey() {
  return ['stddev'] as const
}

export function getStochKey() {
  return ['stoch'] as const
}

export function getStochfKey() {
  return ['stochf'] as const
}

export function getStochrsiKey() {
  return ['stochrsi'] as const
}

export function getStocksKey() {
  return ['stocks'] as const
}

export function getSubKey() {
  return ['sub'] as const
}

export function getSumKey() {
  return ['sum'] as const
}

export function getSupertrendKey() {
  return ['supertrend'] as const
}

export function getSupertrendHeikinashicandlesKey() {
  return ['supertrend_heikinashicandles'] as const
}

export function getSymbolSearchKey() {
  return ['symbol_search'] as const
}

export function getT3maKey() {
  return ['t3ma'] as const
}

export function getTaxInfoKey() {
  return ['tax_info'] as const
}

export function getTechnicalIndicatorsKey() {
  return ['technical_indicators'] as const
}

export function getTemaKey() {
  return ['tema'] as const
}

export function getTimeSeriesKey() {
  return ['time_series'] as const
}

export function getTrangeKey() {
  return ['trange'] as const
}

export function getTrimaKey() {
  return ['trima'] as const
}

export function getTsfKey() {
  return ['tsf'] as const
}

export function getTyppriceKey() {
  return ['typprice'] as const
}

export function getUltoscKey() {
  return ['ultosc'] as const
}

export function getVarKey() {
  return ['var'] as const
}

export function getVwapKey() {
  return ['vwap'] as const
}

export function getWclpriceKey() {
  return ['wclprice'] as const
}

export function getWillrKey() {
  return ['willr'] as const
}

export function getWmaKey() {
  return ['wma'] as const
}

export function getAdQueryKey(options: Parameters<typeof client.ad.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ad', '/ad', keyArgs] as const
}

export function getAdQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ad.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ad.get>>['error'], null>,
>(options: Parameters<typeof client.ad.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ad.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdQueryKey>
  >({
    queryKey: getAdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ad.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAd<
  TData = Extract<Awaited<ReturnType<typeof client.ad.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ad.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ad.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ad.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAdQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAd<
  TData = Extract<Awaited<ReturnType<typeof client.ad.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ad.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ad.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ad.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAdQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAddQueryKey(options: Parameters<typeof client.add.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['add', '/add', keyArgs] as const
}

export function getAddQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.add.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.add.get>>['error'], null>,
>(options: Parameters<typeof client.add.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.add.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAddQueryKey>
  >({
    queryKey: getAddQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.add.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdd<
  TData = Extract<Awaited<ReturnType<typeof client.add.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.add.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.add.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAddQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.add.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAddQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdd<
  TData = Extract<Awaited<ReturnType<typeof client.add.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.add.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.add.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAddQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.add.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAddQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAdoscQueryKey(options: Parameters<typeof client.adosc.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['adosc', '/adosc', keyArgs] as const
}

export function getAdoscQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.adosc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.adosc.get>>['error'], null>,
>(options: Parameters<typeof client.adosc.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.adosc.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdoscQueryKey>
  >({
    queryKey: getAdoscQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.adosc.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdosc<
  TData = Extract<Awaited<ReturnType<typeof client.adosc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.adosc.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.adosc.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdoscQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.adosc.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAdoscQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdosc<
  TData = Extract<Awaited<ReturnType<typeof client.adosc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.adosc.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.adosc.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdoscQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.adosc.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAdoscQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAdxQueryKey(options: Parameters<typeof client.adx.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['adx', '/adx', keyArgs] as const
}

export function getAdxQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.adx.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.adx.get>>['error'], null>,
>(options: Parameters<typeof client.adx.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.adx.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdxQueryKey>
  >({
    queryKey: getAdxQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.adx.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdx<
  TData = Extract<Awaited<ReturnType<typeof client.adx.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.adx.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.adx.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.adx.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAdxQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdx<
  TData = Extract<Awaited<ReturnType<typeof client.adx.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.adx.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.adx.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.adx.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAdxQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAdxrQueryKey(options: Parameters<typeof client.adxr.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['adxr', '/adxr', keyArgs] as const
}

export function getAdxrQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.adxr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.adxr.get>>['error'], null>,
>(options: Parameters<typeof client.adxr.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.adxr.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdxrQueryKey>
  >({
    queryKey: getAdxrQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.adxr.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdxr<
  TData = Extract<Awaited<ReturnType<typeof client.adxr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.adxr.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.adxr.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdxrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.adxr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAdxrQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdxr<
  TData = Extract<Awaited<ReturnType<typeof client.adxr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.adxr.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.adxr.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdxrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.adxr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAdxrQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAnalystRatingsLightQueryKey(
  options?: Parameters<typeof client.analyst_ratings.light.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analyst_ratings', '/analyst_ratings/light', keyArgs] as const
}

export function getAnalystRatingsLightQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.analyst_ratings.light.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analyst_ratings.light.get>>['error'], null>,
>(options?: Parameters<typeof client.analyst_ratings.light.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.analyst_ratings.light.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnalystRatingsLightQueryKey>
  >({
    queryKey: getAnalystRatingsLightQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analyst_ratings.light.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAnalystRatingsLight<
  TData = Extract<
    Awaited<ReturnType<typeof client.analyst_ratings.light.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analyst_ratings.light.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.analyst_ratings.light.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalystRatingsLightQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analyst_ratings.light.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnalystRatingsLightQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnalystRatingsLight<
  TData = Extract<
    Awaited<ReturnType<typeof client.analyst_ratings.light.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analyst_ratings.light.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.analyst_ratings.light.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalystRatingsLightQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analyst_ratings.light.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnalystRatingsLightQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAnalystRatingsUsEquitiesQueryKey(
  options?: Parameters<typeof client.analyst_ratings.us_equities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analyst_ratings', '/analyst_ratings/us_equities', keyArgs] as const
}

export function getAnalystRatingsUsEquitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.analyst_ratings.us_equities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.analyst_ratings.us_equities.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.analyst_ratings.us_equities.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.analyst_ratings.us_equities.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalystRatingsUsEquitiesQueryKey>
  >({
    queryKey: getAnalystRatingsUsEquitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analyst_ratings.us_equities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAnalystRatingsUsEquities<
  TData = Extract<
    Awaited<ReturnType<typeof client.analyst_ratings.us_equities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.analyst_ratings.us_equities.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.analyst_ratings.us_equities.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalystRatingsUsEquitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analyst_ratings.us_equities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnalystRatingsUsEquitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnalystRatingsUsEquities<
  TData = Extract<
    Awaited<ReturnType<typeof client.analyst_ratings.us_equities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.analyst_ratings.us_equities.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.analyst_ratings.us_equities.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalystRatingsUsEquitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analyst_ratings.us_equities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnalystRatingsUsEquitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiUsageQueryKey(options?: Parameters<typeof client.api_usage.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api_usage', '/api_usage', keyArgs] as const
}

export function getApiUsageQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api_usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api_usage.get>>['error'], null>,
>(options?: Parameters<typeof client.api_usage.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api_usage.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsageQueryKey>
  >({
    queryKey: getApiUsageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api_usage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsage<
  TData = Extract<Awaited<ReturnType<typeof client.api_usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api_usage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api_usage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api_usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUsageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUsage<
  TData = Extract<Awaited<ReturnType<typeof client.api_usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api_usage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api_usage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api_usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUsageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApoQueryKey(options: Parameters<typeof client.apo.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apo', '/apo', keyArgs] as const
}

export function getApoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.apo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apo.get>>['error'], null>,
>(options: Parameters<typeof client.apo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.apo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApoQueryKey>
  >({
    queryKey: getApoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApo<
  TData = Extract<Awaited<ReturnType<typeof client.apo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.apo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.apo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApo<
  TData = Extract<Awaited<ReturnType<typeof client.apo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.apo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.apo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAroonQueryKey(options: Parameters<typeof client.aroon.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aroon', '/aroon', keyArgs] as const
}

export function getAroonQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.aroon.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aroon.get>>['error'], null>,
>(options: Parameters<typeof client.aroon.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.aroon.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAroonQueryKey>
  >({
    queryKey: getAroonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.aroon.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAroon<
  TData = Extract<Awaited<ReturnType<typeof client.aroon.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aroon.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.aroon.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAroonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aroon.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAroonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAroon<
  TData = Extract<Awaited<ReturnType<typeof client.aroon.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aroon.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.aroon.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAroonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aroon.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAroonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAroonoscQueryKey(options: Parameters<typeof client.aroonosc.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aroonosc', '/aroonosc', keyArgs] as const
}

export function getAroonoscQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.aroonosc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aroonosc.get>>['error'], null>,
>(options: Parameters<typeof client.aroonosc.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.aroonosc.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAroonoscQueryKey>
  >({
    queryKey: getAroonoscQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.aroonosc.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAroonosc<
  TData = Extract<Awaited<ReturnType<typeof client.aroonosc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aroonosc.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.aroonosc.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAroonoscQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aroonosc.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAroonoscQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAroonosc<
  TData = Extract<Awaited<ReturnType<typeof client.aroonosc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aroonosc.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.aroonosc.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAroonoscQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aroonosc.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAroonoscQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAtrQueryKey(options: Parameters<typeof client.atr.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['atr', '/atr', keyArgs] as const
}

export function getAtrQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.atr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.atr.get>>['error'], null>,
>(options: Parameters<typeof client.atr.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.atr.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAtrQueryKey>
  >({
    queryKey: getAtrQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.atr.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAtr<
  TData = Extract<Awaited<ReturnType<typeof client.atr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.atr.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.atr.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAtrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.atr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAtrQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAtr<
  TData = Extract<Awaited<ReturnType<typeof client.atr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.atr.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.atr.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAtrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.atr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAtrQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAvgQueryKey(options: Parameters<typeof client.avg.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['avg', '/avg', keyArgs] as const
}

export function getAvgQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.avg.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.avg.get>>['error'], null>,
>(options: Parameters<typeof client.avg.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.avg.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAvgQueryKey>
  >({
    queryKey: getAvgQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.avg.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAvg<
  TData = Extract<Awaited<ReturnType<typeof client.avg.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.avg.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.avg.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAvgQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.avg.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAvgQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAvg<
  TData = Extract<Awaited<ReturnType<typeof client.avg.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.avg.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.avg.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAvgQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.avg.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAvgQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAvgpriceQueryKey(options: Parameters<typeof client.avgprice.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['avgprice', '/avgprice', keyArgs] as const
}

export function getAvgpriceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.avgprice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.avgprice.get>>['error'], null>,
>(options: Parameters<typeof client.avgprice.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.avgprice.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAvgpriceQueryKey>
  >({
    queryKey: getAvgpriceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.avgprice.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAvgprice<
  TData = Extract<Awaited<ReturnType<typeof client.avgprice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.avgprice.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.avgprice.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAvgpriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.avgprice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAvgpriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAvgprice<
  TData = Extract<Awaited<ReturnType<typeof client.avgprice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.avgprice.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.avgprice.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAvgpriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.avgprice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAvgpriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBalanceSheetQueryKey(options?: Parameters<typeof client.balance_sheet.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['balance_sheet', '/balance_sheet', keyArgs] as const
}

export function getBalanceSheetQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.balance_sheet.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.balance_sheet.get>>['error'], null>,
>(options?: Parameters<typeof client.balance_sheet.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.balance_sheet.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBalanceSheetQueryKey>
  >({
    queryKey: getBalanceSheetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.balance_sheet.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBalanceSheet<
  TData = Extract<Awaited<ReturnType<typeof client.balance_sheet.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.balance_sheet.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.balance_sheet.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBalanceSheetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.balance_sheet.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBalanceSheetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBalanceSheet<
  TData = Extract<Awaited<ReturnType<typeof client.balance_sheet.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.balance_sheet.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.balance_sheet.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBalanceSheetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.balance_sheet.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBalanceSheetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBalanceSheetConsolidatedQueryKey(
  options?: Parameters<typeof client.balance_sheet.consolidated.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['balance_sheet', '/balance_sheet/consolidated', keyArgs] as const
}

export function getBalanceSheetConsolidatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.balance_sheet.consolidated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.balance_sheet.consolidated.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.balance_sheet.consolidated.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.balance_sheet.consolidated.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBalanceSheetConsolidatedQueryKey>
  >({
    queryKey: getBalanceSheetConsolidatedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.balance_sheet.consolidated.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBalanceSheetConsolidated<
  TData = Extract<
    Awaited<ReturnType<typeof client.balance_sheet.consolidated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.balance_sheet.consolidated.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.balance_sheet.consolidated.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBalanceSheetConsolidatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.balance_sheet.consolidated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBalanceSheetConsolidatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBalanceSheetConsolidated<
  TData = Extract<
    Awaited<ReturnType<typeof client.balance_sheet.consolidated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.balance_sheet.consolidated.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.balance_sheet.consolidated.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBalanceSheetConsolidatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.balance_sheet.consolidated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBalanceSheetConsolidatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBatchMutationKey() {
  return ['batch', '/batch', 'POST'] as const
}

export function getPostBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.batch.post>[0]
      options?: Parameters<typeof client.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.batch.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.batch.post>[0]
          options?: Parameters<typeof client.batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBbandsQueryKey(options: Parameters<typeof client.bbands.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bbands', '/bbands', keyArgs] as const
}

export function getBbandsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.bbands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bbands.get>>['error'], null>,
>(options: Parameters<typeof client.bbands.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bbands.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBbandsQueryKey>
  >({
    queryKey: getBbandsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bbands.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBbands<
  TData = Extract<Awaited<ReturnType<typeof client.bbands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bbands.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bbands.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBbandsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.bbands.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBbandsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBbands<
  TData = Extract<Awaited<ReturnType<typeof client.bbands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bbands.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bbands.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBbandsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.bbands.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBbandsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBetaQueryKey(options: Parameters<typeof client.beta.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['beta', '/beta', keyArgs] as const
}

export function getBetaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.beta.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.beta.get>>['error'], null>,
>(options: Parameters<typeof client.beta.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.beta.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBetaQueryKey>
  >({
    queryKey: getBetaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.beta.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBeta<
  TData = Extract<Awaited<ReturnType<typeof client.beta.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.beta.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.beta.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBetaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.beta.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBetaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBeta<
  TData = Extract<Awaited<ReturnType<typeof client.beta.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.beta.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.beta.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBetaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.beta.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBetaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBondsQueryKey(options?: Parameters<typeof client.bonds.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bonds', '/bonds', keyArgs] as const
}

export function getBondsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.bonds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bonds.get>>['error'], null>,
>(options?: Parameters<typeof client.bonds.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bonds.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBondsQueryKey>
  >({
    queryKey: getBondsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bonds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBonds<
  TData = Extract<Awaited<ReturnType<typeof client.bonds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bonds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bonds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBondsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bonds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBondsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBonds<
  TData = Extract<Awaited<ReturnType<typeof client.bonds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bonds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bonds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBondsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bonds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBondsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBopQueryKey(options: Parameters<typeof client.bop.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bop', '/bop', keyArgs] as const
}

export function getBopQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.bop.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bop.get>>['error'], null>,
>(options: Parameters<typeof client.bop.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bop.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBopQueryKey>
  >({
    queryKey: getBopQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bop.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBop<
  TData = Extract<Awaited<ReturnType<typeof client.bop.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bop.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bop.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBopQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.bop.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBopQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBop<
  TData = Extract<Awaited<ReturnType<typeof client.bop.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bop.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bop.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBopQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.bop.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBopQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCashFlowQueryKey(options?: Parameters<typeof client.cash_flow.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cash_flow', '/cash_flow', keyArgs] as const
}

export function getCashFlowQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cash_flow.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cash_flow.get>>['error'], null>,
>(options?: Parameters<typeof client.cash_flow.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cash_flow.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCashFlowQueryKey>
  >({
    queryKey: getCashFlowQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cash_flow.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCashFlow<
  TData = Extract<Awaited<ReturnType<typeof client.cash_flow.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cash_flow.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cash_flow.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCashFlowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cash_flow.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCashFlowQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCashFlow<
  TData = Extract<Awaited<ReturnType<typeof client.cash_flow.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cash_flow.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cash_flow.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCashFlowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cash_flow.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCashFlowQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCashFlowConsolidatedQueryKey(
  options?: Parameters<typeof client.cash_flow.consolidated.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cash_flow', '/cash_flow/consolidated', keyArgs] as const
}

export function getCashFlowConsolidatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.cash_flow.consolidated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cash_flow.consolidated.get>>['error'], null>,
>(options?: Parameters<typeof client.cash_flow.consolidated.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cash_flow.consolidated.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCashFlowConsolidatedQueryKey>
  >({
    queryKey: getCashFlowConsolidatedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cash_flow.consolidated.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCashFlowConsolidated<
  TData = Extract<
    Awaited<ReturnType<typeof client.cash_flow.consolidated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cash_flow.consolidated.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.cash_flow.consolidated.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCashFlowConsolidatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cash_flow.consolidated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCashFlowConsolidatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCashFlowConsolidated<
  TData = Extract<
    Awaited<ReturnType<typeof client.cash_flow.consolidated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cash_flow.consolidated.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.cash_flow.consolidated.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCashFlowConsolidatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cash_flow.consolidated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCashFlowConsolidatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCciQueryKey(options: Parameters<typeof client.cci.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cci', '/cci', keyArgs] as const
}

export function getCciQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cci.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cci.get>>['error'], null>,
>(options: Parameters<typeof client.cci.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cci.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCciQueryKey>
  >({
    queryKey: getCciQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cci.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCci<
  TData = Extract<Awaited<ReturnType<typeof client.cci.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cci.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cci.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCciQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.cci.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCciQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCci<
  TData = Extract<Awaited<ReturnType<typeof client.cci.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cci.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cci.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCciQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.cci.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCciQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCeilQueryKey(options: Parameters<typeof client.ceil.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ceil', '/ceil', keyArgs] as const
}

export function getCeilQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ceil.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ceil.get>>['error'], null>,
>(options: Parameters<typeof client.ceil.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ceil.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCeilQueryKey>
  >({
    queryKey: getCeilQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ceil.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCeil<
  TData = Extract<Awaited<ReturnType<typeof client.ceil.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ceil.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ceil.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCeilQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ceil.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCeilQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCeil<
  TData = Extract<Awaited<ReturnType<typeof client.ceil.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ceil.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ceil.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCeilQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ceil.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCeilQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCmoQueryKey(options: Parameters<typeof client.cmo.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cmo', '/cmo', keyArgs] as const
}

export function getCmoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cmo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cmo.get>>['error'], null>,
>(options: Parameters<typeof client.cmo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cmo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCmoQueryKey>
  >({
    queryKey: getCmoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cmo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCmo<
  TData = Extract<Awaited<ReturnType<typeof client.cmo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cmo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cmo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCmoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.cmo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCmoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCmo<
  TData = Extract<Awaited<ReturnType<typeof client.cmo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cmo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cmo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCmoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.cmo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCmoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCommoditiesQueryKey(options?: Parameters<typeof client.commodities.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['commodities', '/commodities', keyArgs] as const
}

export function getCommoditiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.commodities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.commodities.get>>['error'], null>,
>(options?: Parameters<typeof client.commodities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.commodities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCommoditiesQueryKey>
  >({
    queryKey: getCommoditiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.commodities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommodities<
  TData = Extract<Awaited<ReturnType<typeof client.commodities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.commodities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.commodities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCommoditiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.commodities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCommoditiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCommodities<
  TData = Extract<Awaited<ReturnType<typeof client.commodities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.commodities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.commodities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCommoditiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.commodities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCommoditiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCoppockQueryKey(options: Parameters<typeof client.coppock.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['coppock', '/coppock', keyArgs] as const
}

export function getCoppockQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.coppock.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.coppock.get>>['error'], null>,
>(options: Parameters<typeof client.coppock.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.coppock.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCoppockQueryKey>
  >({
    queryKey: getCoppockQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.coppock.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCoppock<
  TData = Extract<Awaited<ReturnType<typeof client.coppock.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.coppock.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.coppock.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCoppockQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.coppock.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCoppockQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCoppock<
  TData = Extract<Awaited<ReturnType<typeof client.coppock.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.coppock.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.coppock.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCoppockQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.coppock.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCoppockQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCorrelQueryKey(options: Parameters<typeof client.correl.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['correl', '/correl', keyArgs] as const
}

export function getCorrelQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.correl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.correl.get>>['error'], null>,
>(options: Parameters<typeof client.correl.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.correl.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCorrelQueryKey>
  >({
    queryKey: getCorrelQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.correl.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCorrel<
  TData = Extract<Awaited<ReturnType<typeof client.correl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.correl.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.correl.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCorrelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.correl.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCorrelQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCorrel<
  TData = Extract<Awaited<ReturnType<typeof client.correl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.correl.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.correl.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCorrelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.correl.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCorrelQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCountriesQueryKey() {
  return ['countries', '/countries'] as const
}

export function getCountriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.countries.get>>['error'], null>,
>(options?: Parameters<typeof client.countries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCountriesQueryKey>
  >({
    queryKey: getCountriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCountries<
  TData = Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCountriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCountries<
  TData = Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCountriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCrossListingsQueryKey(options: Parameters<typeof client.cross_listings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cross_listings', '/cross_listings', keyArgs] as const
}

export function getCrossListingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cross_listings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cross_listings.get>>['error'], null>,
>(options: Parameters<typeof client.cross_listings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cross_listings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCrossListingsQueryKey>
  >({
    queryKey: getCrossListingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cross_listings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrossListings<
  TData = Extract<Awaited<ReturnType<typeof client.cross_listings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cross_listings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cross_listings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrossListingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.cross_listings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCrossListingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrossListings<
  TData = Extract<Awaited<ReturnType<typeof client.cross_listings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cross_listings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cross_listings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrossListingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.cross_listings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCrossListingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCrsiQueryKey(options: Parameters<typeof client.crsi.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crsi', '/crsi', keyArgs] as const
}

export function getCrsiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.crsi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crsi.get>>['error'], null>,
>(options: Parameters<typeof client.crsi.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.crsi.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCrsiQueryKey>
  >({
    queryKey: getCrsiQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crsi.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrsi<
  TData = Extract<Awaited<ReturnType<typeof client.crsi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crsi.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crsi.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrsiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crsi.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCrsiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrsi<
  TData = Extract<Awaited<ReturnType<typeof client.crsi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crsi.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crsi.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrsiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crsi.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCrsiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCryptocurrenciesQueryKey(
  options?: Parameters<typeof client.cryptocurrencies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cryptocurrencies', '/cryptocurrencies', keyArgs] as const
}

export function getCryptocurrenciesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cryptocurrencies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cryptocurrencies.get>>['error'], null>,
>(options?: Parameters<typeof client.cryptocurrencies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cryptocurrencies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCryptocurrenciesQueryKey>
  >({
    queryKey: getCryptocurrenciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cryptocurrencies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCryptocurrencies<
  TData = Extract<Awaited<ReturnType<typeof client.cryptocurrencies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cryptocurrencies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cryptocurrencies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCryptocurrenciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cryptocurrencies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCryptocurrenciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCryptocurrencies<
  TData = Extract<Awaited<ReturnType<typeof client.cryptocurrencies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cryptocurrencies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cryptocurrencies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCryptocurrenciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cryptocurrencies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCryptocurrenciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCryptocurrencyExchangesQueryKey(
  options?: Parameters<typeof client.cryptocurrency_exchanges.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cryptocurrency_exchanges', '/cryptocurrency_exchanges', keyArgs] as const
}

export function getCryptocurrencyExchangesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.cryptocurrency_exchanges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cryptocurrency_exchanges.get>>['error'], null>,
>(options?: Parameters<typeof client.cryptocurrency_exchanges.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.cryptocurrency_exchanges.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCryptocurrencyExchangesQueryKey>
  >({
    queryKey: getCryptocurrencyExchangesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cryptocurrency_exchanges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCryptocurrencyExchanges<
  TData = Extract<
    Awaited<ReturnType<typeof client.cryptocurrency_exchanges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cryptocurrency_exchanges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.cryptocurrency_exchanges.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCryptocurrencyExchangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cryptocurrency_exchanges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCryptocurrencyExchangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCryptocurrencyExchanges<
  TData = Extract<
    Awaited<ReturnType<typeof client.cryptocurrency_exchanges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cryptocurrency_exchanges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.cryptocurrency_exchanges.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCryptocurrencyExchangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cryptocurrency_exchanges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCryptocurrencyExchangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCurrencyConversionQueryKey(
  options: Parameters<typeof client.currency_conversion.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['currency_conversion', '/currency_conversion', keyArgs] as const
}

export function getCurrencyConversionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.currency_conversion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.currency_conversion.get>>['error'], null>,
>(options: Parameters<typeof client.currency_conversion.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.currency_conversion.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCurrencyConversionQueryKey>
  >({
    queryKey: getCurrencyConversionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.currency_conversion.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCurrencyConversion<
  TData = Extract<
    Awaited<ReturnType<typeof client.currency_conversion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.currency_conversion.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.currency_conversion.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCurrencyConversionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.currency_conversion.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCurrencyConversionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCurrencyConversion<
  TData = Extract<
    Awaited<ReturnType<typeof client.currency_conversion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.currency_conversion.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.currency_conversion.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCurrencyConversionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.currency_conversion.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCurrencyConversionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDemaQueryKey(options: Parameters<typeof client.dema.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dema', '/dema', keyArgs] as const
}

export function getDemaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dema.get>>['error'], null>,
>(options: Parameters<typeof client.dema.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dema.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDemaQueryKey>
  >({
    queryKey: getDemaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dema.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDema<
  TData = Extract<Awaited<ReturnType<typeof client.dema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dema.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dema.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.dema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDemaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDema<
  TData = Extract<Awaited<ReturnType<typeof client.dema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dema.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dema.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.dema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDemaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDirectHoldersQueryKey(
  options?: Parameters<typeof client.direct_holders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['direct_holders', '/direct_holders', keyArgs] as const
}

export function getDirectHoldersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.direct_holders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.direct_holders.get>>['error'], null>,
>(options?: Parameters<typeof client.direct_holders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.direct_holders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDirectHoldersQueryKey>
  >({
    queryKey: getDirectHoldersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.direct_holders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDirectHolders<
  TData = Extract<Awaited<ReturnType<typeof client.direct_holders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.direct_holders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.direct_holders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDirectHoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.direct_holders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDirectHoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDirectHolders<
  TData = Extract<Awaited<ReturnType<typeof client.direct_holders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.direct_holders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.direct_holders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDirectHoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.direct_holders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDirectHoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDivQueryKey(options: Parameters<typeof client.div.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['div', '/div', keyArgs] as const
}

export function getDivQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.div.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.div.get>>['error'], null>,
>(options: Parameters<typeof client.div.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.div.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDivQueryKey>
  >({
    queryKey: getDivQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.div.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDiv<
  TData = Extract<Awaited<ReturnType<typeof client.div.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.div.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.div.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDivQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.div.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDivQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDiv<
  TData = Extract<Awaited<ReturnType<typeof client.div.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.div.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.div.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDivQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.div.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDivQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDividendsQueryKey(options?: Parameters<typeof client.dividends.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dividends', '/dividends', keyArgs] as const
}

export function getDividendsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dividends.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dividends.get>>['error'], null>,
>(options?: Parameters<typeof client.dividends.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dividends.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDividendsQueryKey>
  >({
    queryKey: getDividendsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dividends.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDividends<
  TData = Extract<Awaited<ReturnType<typeof client.dividends.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dividends.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dividends.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDividendsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dividends.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDividendsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDividends<
  TData = Extract<Awaited<ReturnType<typeof client.dividends.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dividends.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dividends.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDividendsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dividends.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDividendsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDividendsCalendarQueryKey(
  options?: Parameters<typeof client.dividends_calendar.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dividends_calendar', '/dividends_calendar', keyArgs] as const
}

export function getDividendsCalendarQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.dividends_calendar.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dividends_calendar.get>>['error'], null>,
>(options?: Parameters<typeof client.dividends_calendar.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dividends_calendar.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDividendsCalendarQueryKey>
  >({
    queryKey: getDividendsCalendarQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dividends_calendar.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDividendsCalendar<
  TData = Extract<
    Awaited<ReturnType<typeof client.dividends_calendar.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dividends_calendar.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dividends_calendar.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDividendsCalendarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dividends_calendar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDividendsCalendarQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDividendsCalendar<
  TData = Extract<
    Awaited<ReturnType<typeof client.dividends_calendar.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dividends_calendar.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dividends_calendar.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDividendsCalendarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dividends_calendar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDividendsCalendarQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDpoQueryKey(options: Parameters<typeof client.dpo.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dpo', '/dpo', keyArgs] as const
}

export function getDpoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dpo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dpo.get>>['error'], null>,
>(options: Parameters<typeof client.dpo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dpo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDpoQueryKey>
  >({
    queryKey: getDpoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dpo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDpo<
  TData = Extract<Awaited<ReturnType<typeof client.dpo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dpo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dpo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDpoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.dpo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDpoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDpo<
  TData = Extract<Awaited<ReturnType<typeof client.dpo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dpo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dpo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDpoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.dpo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDpoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDxQueryKey(options: Parameters<typeof client.dx.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dx', '/dx', keyArgs] as const
}

export function getDxQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dx.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dx.get>>['error'], null>,
>(options: Parameters<typeof client.dx.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dx.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDxQueryKey>
  >({
    queryKey: getDxQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dx.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDx<
  TData = Extract<Awaited<ReturnType<typeof client.dx.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dx.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dx.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.dx.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDxQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDx<
  TData = Extract<Awaited<ReturnType<typeof client.dx.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dx.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dx.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.dx.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDxQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEarliestTimestampQueryKey(
  options: Parameters<typeof client.earliest_timestamp.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['earliest_timestamp', '/earliest_timestamp', keyArgs] as const
}

export function getEarliestTimestampQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.earliest_timestamp.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.earliest_timestamp.get>>['error'], null>,
>(options: Parameters<typeof client.earliest_timestamp.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.earliest_timestamp.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEarliestTimestampQueryKey>
  >({
    queryKey: getEarliestTimestampQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.earliest_timestamp.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEarliestTimestamp<
  TData = Extract<
    Awaited<ReturnType<typeof client.earliest_timestamp.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.earliest_timestamp.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.earliest_timestamp.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEarliestTimestampQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.earliest_timestamp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEarliestTimestampQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEarliestTimestamp<
  TData = Extract<
    Awaited<ReturnType<typeof client.earliest_timestamp.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.earliest_timestamp.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.earliest_timestamp.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEarliestTimestampQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.earliest_timestamp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEarliestTimestampQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEarningsQueryKey(options?: Parameters<typeof client.earnings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['earnings', '/earnings', keyArgs] as const
}

export function getEarningsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.earnings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.earnings.get>>['error'], null>,
>(options?: Parameters<typeof client.earnings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.earnings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEarningsQueryKey>
  >({
    queryKey: getEarningsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.earnings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEarnings<
  TData = Extract<Awaited<ReturnType<typeof client.earnings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.earnings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.earnings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEarningsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.earnings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEarningsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEarnings<
  TData = Extract<Awaited<ReturnType<typeof client.earnings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.earnings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.earnings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEarningsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.earnings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEarningsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEarningsCalendarQueryKey(
  options?: Parameters<typeof client.earnings_calendar.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['earnings_calendar', '/earnings_calendar', keyArgs] as const
}

export function getEarningsCalendarQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.earnings_calendar.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.earnings_calendar.get>>['error'], null>,
>(options?: Parameters<typeof client.earnings_calendar.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.earnings_calendar.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEarningsCalendarQueryKey>
  >({
    queryKey: getEarningsCalendarQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.earnings_calendar.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEarningsCalendar<
  TData = Extract<
    Awaited<ReturnType<typeof client.earnings_calendar.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.earnings_calendar.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.earnings_calendar.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEarningsCalendarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.earnings_calendar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEarningsCalendarQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEarningsCalendar<
  TData = Extract<
    Awaited<ReturnType<typeof client.earnings_calendar.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.earnings_calendar.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.earnings_calendar.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEarningsCalendarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.earnings_calendar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEarningsCalendarQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEarningsEstimateQueryKey(
  options?: Parameters<typeof client.earnings_estimate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['earnings_estimate', '/earnings_estimate', keyArgs] as const
}

export function getEarningsEstimateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.earnings_estimate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.earnings_estimate.get>>['error'], null>,
>(options?: Parameters<typeof client.earnings_estimate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.earnings_estimate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEarningsEstimateQueryKey>
  >({
    queryKey: getEarningsEstimateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.earnings_estimate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEarningsEstimate<
  TData = Extract<
    Awaited<ReturnType<typeof client.earnings_estimate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.earnings_estimate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.earnings_estimate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEarningsEstimateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.earnings_estimate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEarningsEstimateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEarningsEstimate<
  TData = Extract<
    Awaited<ReturnType<typeof client.earnings_estimate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.earnings_estimate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.earnings_estimate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEarningsEstimateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.earnings_estimate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEarningsEstimateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEdgarFilingsArchiveQueryKey(
  options?: Parameters<typeof client.edgar_filings.archive.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['edgar_filings', '/edgar_filings/archive', keyArgs] as const
}

export function getEdgarFilingsArchiveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.edgar_filings.archive.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.edgar_filings.archive.get>>['error'], null>,
>(options?: Parameters<typeof client.edgar_filings.archive.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.edgar_filings.archive.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEdgarFilingsArchiveQueryKey>
  >({
    queryKey: getEdgarFilingsArchiveQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.edgar_filings.archive.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEdgarFilingsArchive<
  TData = Extract<
    Awaited<ReturnType<typeof client.edgar_filings.archive.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.edgar_filings.archive.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.edgar_filings.archive.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEdgarFilingsArchiveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.edgar_filings.archive.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEdgarFilingsArchiveQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEdgarFilingsArchive<
  TData = Extract<
    Awaited<ReturnType<typeof client.edgar_filings.archive.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.edgar_filings.archive.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.edgar_filings.archive.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEdgarFilingsArchiveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.edgar_filings.archive.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEdgarFilingsArchiveQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEmaQueryKey(options: Parameters<typeof client.ema.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ema', '/ema', keyArgs] as const
}

export function getEmaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ema.get>>['error'], null>,
>(options: Parameters<typeof client.ema.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ema.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEmaQueryKey>
  >({
    queryKey: getEmaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ema.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEma<
  TData = Extract<Awaited<ReturnType<typeof client.ema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ema.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ema.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEmaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEmaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEma<
  TData = Extract<Awaited<ReturnType<typeof client.ema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ema.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ema.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEmaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEmaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEodQueryKey(options?: Parameters<typeof client.eod.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eod', '/eod', keyArgs] as const
}

export function getEodQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.eod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eod.get>>['error'], null>,
>(options?: Parameters<typeof client.eod.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.eod.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEodQueryKey>
  >({
    queryKey: getEodQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eod.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEod<
  TData = Extract<Awaited<ReturnType<typeof client.eod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eod.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eod.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eod.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEodQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEod<
  TData = Extract<Awaited<ReturnType<typeof client.eod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eod.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eod.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eod.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEodQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEpsRevisionsQueryKey(options?: Parameters<typeof client.eps_revisions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eps_revisions', '/eps_revisions', keyArgs] as const
}

export function getEpsRevisionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.eps_revisions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eps_revisions.get>>['error'], null>,
>(options?: Parameters<typeof client.eps_revisions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.eps_revisions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEpsRevisionsQueryKey>
  >({
    queryKey: getEpsRevisionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eps_revisions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEpsRevisions<
  TData = Extract<Awaited<ReturnType<typeof client.eps_revisions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eps_revisions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eps_revisions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEpsRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eps_revisions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEpsRevisionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEpsRevisions<
  TData = Extract<Awaited<ReturnType<typeof client.eps_revisions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eps_revisions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eps_revisions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEpsRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eps_revisions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEpsRevisionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEpsTrendQueryKey(options?: Parameters<typeof client.eps_trend.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eps_trend', '/eps_trend', keyArgs] as const
}

export function getEpsTrendQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.eps_trend.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eps_trend.get>>['error'], null>,
>(options?: Parameters<typeof client.eps_trend.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.eps_trend.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEpsTrendQueryKey>
  >({
    queryKey: getEpsTrendQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eps_trend.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEpsTrend<
  TData = Extract<Awaited<ReturnType<typeof client.eps_trend.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eps_trend.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eps_trend.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEpsTrendQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eps_trend.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEpsTrendQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEpsTrend<
  TData = Extract<Awaited<ReturnType<typeof client.eps_trend.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eps_trend.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eps_trend.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEpsTrendQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eps_trend.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEpsTrendQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEtfsQueryKey(options?: Parameters<typeof client.etfs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['etfs', '/etfs', keyArgs] as const
}

export function getEtfsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.etfs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.get>>['error'], null>,
>(options?: Parameters<typeof client.etfs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.etfs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEtfsQueryKey>
  >({
    queryKey: getEtfsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.etfs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEtfs<
  TData = Extract<Awaited<ReturnType<typeof client.etfs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.etfs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEtfsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.etfs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEtfsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEtfs<
  TData = Extract<Awaited<ReturnType<typeof client.etfs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.etfs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEtfsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.etfs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEtfsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEtfsFamilyQueryKey(options?: Parameters<typeof client.etfs.family.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['etfs', '/etfs/family', keyArgs] as const
}

export function getEtfsFamilyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.etfs.family.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.family.get>>['error'], null>,
>(options?: Parameters<typeof client.etfs.family.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.etfs.family.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEtfsFamilyQueryKey>
  >({
    queryKey: getEtfsFamilyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.etfs.family.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEtfsFamily<
  TData = Extract<Awaited<ReturnType<typeof client.etfs.family.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.family.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.etfs.family.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEtfsFamilyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.etfs.family.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEtfsFamilyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEtfsFamily<
  TData = Extract<Awaited<ReturnType<typeof client.etfs.family.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.family.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.etfs.family.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEtfsFamilyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.etfs.family.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEtfsFamilyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEtfsListQueryKey(options?: Parameters<typeof client.etfs.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['etfs', '/etfs/list', keyArgs] as const
}

export function getEtfsListQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.etfs.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.list.get>>['error'], null>,
>(options?: Parameters<typeof client.etfs.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.etfs.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEtfsListQueryKey>
  >({
    queryKey: getEtfsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.etfs.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEtfsList<
  TData = Extract<Awaited<ReturnType<typeof client.etfs.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.etfs.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEtfsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.etfs.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEtfsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEtfsList<
  TData = Extract<Awaited<ReturnType<typeof client.etfs.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.etfs.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEtfsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.etfs.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEtfsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEtfsTypeQueryKey(options?: Parameters<typeof client.etfs.type.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['etfs', '/etfs/type', keyArgs] as const
}

export function getEtfsTypeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.etfs.type.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.type.get>>['error'], null>,
>(options?: Parameters<typeof client.etfs.type.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.etfs.type.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEtfsTypeQueryKey>
  >({
    queryKey: getEtfsTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.etfs.type.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEtfsType<
  TData = Extract<Awaited<ReturnType<typeof client.etfs.type.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.type.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.etfs.type.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEtfsTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.etfs.type.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEtfsTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEtfsType<
  TData = Extract<Awaited<ReturnType<typeof client.etfs.type.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.type.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.etfs.type.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEtfsTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.etfs.type.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEtfsTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEtfsWorldQueryKey(options?: Parameters<typeof client.etfs.world.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['etfs', '/etfs/world', keyArgs] as const
}

export function getEtfsWorldQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.etfs.world.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.world.get>>['error'], null>,
>(options?: Parameters<typeof client.etfs.world.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.etfs.world.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEtfsWorldQueryKey>
  >({
    queryKey: getEtfsWorldQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.etfs.world.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEtfsWorld<
  TData = Extract<Awaited<ReturnType<typeof client.etfs.world.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.world.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.etfs.world.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEtfsWorldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.etfs.world.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEtfsWorldQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEtfsWorld<
  TData = Extract<Awaited<ReturnType<typeof client.etfs.world.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.world.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.etfs.world.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEtfsWorldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.etfs.world.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEtfsWorldQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEtfsWorldCompositionQueryKey(
  options?: Parameters<typeof client.etfs.world.composition.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['etfs', '/etfs/world/composition', keyArgs] as const
}

export function getEtfsWorldCompositionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.etfs.world.composition.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.world.composition.get>>['error'], null>,
>(options?: Parameters<typeof client.etfs.world.composition.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.etfs.world.composition.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEtfsWorldCompositionQueryKey>
  >({
    queryKey: getEtfsWorldCompositionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.etfs.world.composition.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEtfsWorldComposition<
  TData = Extract<
    Awaited<ReturnType<typeof client.etfs.world.composition.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.world.composition.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.etfs.world.composition.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEtfsWorldCompositionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.etfs.world.composition.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEtfsWorldCompositionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEtfsWorldComposition<
  TData = Extract<
    Awaited<ReturnType<typeof client.etfs.world.composition.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.world.composition.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.etfs.world.composition.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEtfsWorldCompositionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.etfs.world.composition.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEtfsWorldCompositionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEtfsWorldPerformanceQueryKey(
  options?: Parameters<typeof client.etfs.world.performance.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['etfs', '/etfs/world/performance', keyArgs] as const
}

export function getEtfsWorldPerformanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.etfs.world.performance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.world.performance.get>>['error'], null>,
>(options?: Parameters<typeof client.etfs.world.performance.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.etfs.world.performance.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEtfsWorldPerformanceQueryKey>
  >({
    queryKey: getEtfsWorldPerformanceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.etfs.world.performance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEtfsWorldPerformance<
  TData = Extract<
    Awaited<ReturnType<typeof client.etfs.world.performance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.world.performance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.etfs.world.performance.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEtfsWorldPerformanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.etfs.world.performance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEtfsWorldPerformanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEtfsWorldPerformance<
  TData = Extract<
    Awaited<ReturnType<typeof client.etfs.world.performance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.world.performance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.etfs.world.performance.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEtfsWorldPerformanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.etfs.world.performance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEtfsWorldPerformanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEtfsWorldRiskQueryKey(
  options?: Parameters<typeof client.etfs.world.risk.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['etfs', '/etfs/world/risk', keyArgs] as const
}

export function getEtfsWorldRiskQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.etfs.world.risk.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.world.risk.get>>['error'], null>,
>(options?: Parameters<typeof client.etfs.world.risk.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.etfs.world.risk.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEtfsWorldRiskQueryKey>
  >({
    queryKey: getEtfsWorldRiskQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.etfs.world.risk.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEtfsWorldRisk<
  TData = Extract<Awaited<ReturnType<typeof client.etfs.world.risk.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.world.risk.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.etfs.world.risk.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEtfsWorldRiskQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.etfs.world.risk.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEtfsWorldRiskQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEtfsWorldRisk<
  TData = Extract<Awaited<ReturnType<typeof client.etfs.world.risk.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.world.risk.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.etfs.world.risk.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEtfsWorldRiskQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.etfs.world.risk.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEtfsWorldRiskQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEtfsWorldSummaryQueryKey(
  options?: Parameters<typeof client.etfs.world.summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['etfs', '/etfs/world/summary', keyArgs] as const
}

export function getEtfsWorldSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.etfs.world.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.world.summary.get>>['error'], null>,
>(options?: Parameters<typeof client.etfs.world.summary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.etfs.world.summary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEtfsWorldSummaryQueryKey>
  >({
    queryKey: getEtfsWorldSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.etfs.world.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEtfsWorldSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.etfs.world.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.world.summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.etfs.world.summary.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEtfsWorldSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.etfs.world.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEtfsWorldSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEtfsWorldSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.etfs.world.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.world.summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.etfs.world.summary.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEtfsWorldSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.etfs.world.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEtfsWorldSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getExchangeRateQueryKey(options: Parameters<typeof client.exchange_rate.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['exchange_rate', '/exchange_rate', keyArgs] as const
}

export function getExchangeRateQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.exchange_rate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.exchange_rate.get>>['error'], null>,
>(options: Parameters<typeof client.exchange_rate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.exchange_rate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExchangeRateQueryKey>
  >({
    queryKey: getExchangeRateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.exchange_rate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExchangeRate<
  TData = Extract<Awaited<ReturnType<typeof client.exchange_rate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.exchange_rate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.exchange_rate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExchangeRateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.exchange_rate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getExchangeRateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExchangeRate<
  TData = Extract<Awaited<ReturnType<typeof client.exchange_rate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.exchange_rate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.exchange_rate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExchangeRateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.exchange_rate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getExchangeRateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getExchangeScheduleQueryKey(
  options?: Parameters<typeof client.exchange_schedule.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['exchange_schedule', '/exchange_schedule', keyArgs] as const
}

export function getExchangeScheduleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.exchange_schedule.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.exchange_schedule.get>>['error'], null>,
>(options?: Parameters<typeof client.exchange_schedule.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.exchange_schedule.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExchangeScheduleQueryKey>
  >({
    queryKey: getExchangeScheduleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.exchange_schedule.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExchangeSchedule<
  TData = Extract<
    Awaited<ReturnType<typeof client.exchange_schedule.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.exchange_schedule.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.exchange_schedule.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExchangeScheduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.exchange_schedule.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExchangeScheduleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExchangeSchedule<
  TData = Extract<
    Awaited<ReturnType<typeof client.exchange_schedule.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.exchange_schedule.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.exchange_schedule.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExchangeScheduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.exchange_schedule.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExchangeScheduleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getExchangesQueryKey(options?: Parameters<typeof client.exchanges.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['exchanges', '/exchanges', keyArgs] as const
}

export function getExchangesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.exchanges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.exchanges.get>>['error'], null>,
>(options?: Parameters<typeof client.exchanges.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.exchanges.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExchangesQueryKey>
  >({
    queryKey: getExchangesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.exchanges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExchanges<
  TData = Extract<Awaited<ReturnType<typeof client.exchanges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.exchanges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.exchanges.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExchangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.exchanges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExchangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExchanges<
  TData = Extract<Awaited<ReturnType<typeof client.exchanges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.exchanges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.exchanges.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExchangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.exchanges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExchangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getExpQueryKey(options: Parameters<typeof client.exp.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['exp', '/exp', keyArgs] as const
}

export function getExpQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.exp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.exp.get>>['error'], null>,
>(options: Parameters<typeof client.exp.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.exp.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExpQueryKey>
  >({
    queryKey: getExpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.exp.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExp<
  TData = Extract<Awaited<ReturnType<typeof client.exp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.exp.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.exp.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.exp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getExpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExp<
  TData = Extract<Awaited<ReturnType<typeof client.exp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.exp.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.exp.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.exp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getExpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFloorQueryKey(options: Parameters<typeof client.floor.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['floor', '/floor', keyArgs] as const
}

export function getFloorQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.floor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.floor.get>>['error'], null>,
>(options: Parameters<typeof client.floor.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.floor.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFloorQueryKey>
  >({
    queryKey: getFloorQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.floor.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFloor<
  TData = Extract<Awaited<ReturnType<typeof client.floor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.floor.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.floor.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFloorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.floor.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFloorQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFloor<
  TData = Extract<Awaited<ReturnType<typeof client.floor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.floor.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.floor.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFloorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.floor.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFloorQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getForexPairsQueryKey(options?: Parameters<typeof client.forex_pairs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['forex_pairs', '/forex_pairs', keyArgs] as const
}

export function getForexPairsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.forex_pairs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.forex_pairs.get>>['error'], null>,
>(options?: Parameters<typeof client.forex_pairs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.forex_pairs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getForexPairsQueryKey>
  >({
    queryKey: getForexPairsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.forex_pairs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useForexPairs<
  TData = Extract<Awaited<ReturnType<typeof client.forex_pairs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.forex_pairs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.forex_pairs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getForexPairsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.forex_pairs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getForexPairsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseForexPairs<
  TData = Extract<Awaited<ReturnType<typeof client.forex_pairs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.forex_pairs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.forex_pairs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getForexPairsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.forex_pairs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getForexPairsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFundHoldersQueryKey(options?: Parameters<typeof client.fund_holders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fund_holders', '/fund_holders', keyArgs] as const
}

export function getFundHoldersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.fund_holders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fund_holders.get>>['error'], null>,
>(options?: Parameters<typeof client.fund_holders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.fund_holders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFundHoldersQueryKey>
  >({
    queryKey: getFundHoldersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fund_holders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFundHolders<
  TData = Extract<Awaited<ReturnType<typeof client.fund_holders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fund_holders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.fund_holders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFundHoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fund_holders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFundHoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFundHolders<
  TData = Extract<Awaited<ReturnType<typeof client.fund_holders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fund_holders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.fund_holders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFundHoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fund_holders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFundHoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFundsQueryKey(options?: Parameters<typeof client.funds.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['funds', '/funds', keyArgs] as const
}

export function getFundsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.funds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.funds.get>>['error'], null>,
>(options?: Parameters<typeof client.funds.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.funds.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFundsQueryKey>
  >({
    queryKey: getFundsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.funds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFunds<
  TData = Extract<Awaited<ReturnType<typeof client.funds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.funds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.funds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFundsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.funds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFundsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFunds<
  TData = Extract<Awaited<ReturnType<typeof client.funds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.funds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.funds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFundsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.funds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFundsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGrowthEstimatesQueryKey(
  options?: Parameters<typeof client.growth_estimates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['growth_estimates', '/growth_estimates', keyArgs] as const
}

export function getGrowthEstimatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.growth_estimates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.growth_estimates.get>>['error'], null>,
>(options?: Parameters<typeof client.growth_estimates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.growth_estimates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGrowthEstimatesQueryKey>
  >({
    queryKey: getGrowthEstimatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.growth_estimates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGrowthEstimates<
  TData = Extract<Awaited<ReturnType<typeof client.growth_estimates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.growth_estimates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.growth_estimates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGrowthEstimatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.growth_estimates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGrowthEstimatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGrowthEstimates<
  TData = Extract<Awaited<ReturnType<typeof client.growth_estimates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.growth_estimates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.growth_estimates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGrowthEstimatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.growth_estimates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGrowthEstimatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHeikinashicandlesQueryKey(
  options: Parameters<typeof client.heikinashicandles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['heikinashicandles', '/heikinashicandles', keyArgs] as const
}

export function getHeikinashicandlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.heikinashicandles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.heikinashicandles.get>>['error'], null>,
>(options: Parameters<typeof client.heikinashicandles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.heikinashicandles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHeikinashicandlesQueryKey>
  >({
    queryKey: getHeikinashicandlesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.heikinashicandles.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHeikinashicandles<
  TData = Extract<
    Awaited<ReturnType<typeof client.heikinashicandles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.heikinashicandles.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.heikinashicandles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHeikinashicandlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.heikinashicandles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getHeikinashicandlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHeikinashicandles<
  TData = Extract<
    Awaited<ReturnType<typeof client.heikinashicandles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.heikinashicandles.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.heikinashicandles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHeikinashicandlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.heikinashicandles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getHeikinashicandlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHlc3QueryKey(options: Parameters<typeof client.hlc3.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hlc3', '/hlc3', keyArgs] as const
}

export function getHlc3QueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hlc3.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hlc3.get>>['error'], null>,
>(options: Parameters<typeof client.hlc3.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hlc3.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHlc3QueryKey>
  >({
    queryKey: getHlc3QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hlc3.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHlc3<
  TData = Extract<Awaited<ReturnType<typeof client.hlc3.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hlc3.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hlc3.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHlc3QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hlc3.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getHlc3QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHlc3<
  TData = Extract<Awaited<ReturnType<typeof client.hlc3.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hlc3.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hlc3.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHlc3QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hlc3.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getHlc3QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHtDcperiodQueryKey(options: Parameters<typeof client.ht_dcperiod.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ht_dcperiod', '/ht_dcperiod', keyArgs] as const
}

export function getHtDcperiodQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ht_dcperiod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ht_dcperiod.get>>['error'], null>,
>(options: Parameters<typeof client.ht_dcperiod.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ht_dcperiod.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHtDcperiodQueryKey>
  >({
    queryKey: getHtDcperiodQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ht_dcperiod.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHtDcperiod<
  TData = Extract<Awaited<ReturnType<typeof client.ht_dcperiod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ht_dcperiod.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ht_dcperiod.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHtDcperiodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ht_dcperiod.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getHtDcperiodQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHtDcperiod<
  TData = Extract<Awaited<ReturnType<typeof client.ht_dcperiod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ht_dcperiod.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ht_dcperiod.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHtDcperiodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ht_dcperiod.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getHtDcperiodQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHtDcphaseQueryKey(options: Parameters<typeof client.ht_dcphase.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ht_dcphase', '/ht_dcphase', keyArgs] as const
}

export function getHtDcphaseQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ht_dcphase.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ht_dcphase.get>>['error'], null>,
>(options: Parameters<typeof client.ht_dcphase.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ht_dcphase.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHtDcphaseQueryKey>
  >({
    queryKey: getHtDcphaseQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ht_dcphase.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHtDcphase<
  TData = Extract<Awaited<ReturnType<typeof client.ht_dcphase.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ht_dcphase.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ht_dcphase.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHtDcphaseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ht_dcphase.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getHtDcphaseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHtDcphase<
  TData = Extract<Awaited<ReturnType<typeof client.ht_dcphase.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ht_dcphase.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ht_dcphase.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHtDcphaseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ht_dcphase.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getHtDcphaseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHtPhasorQueryKey(options: Parameters<typeof client.ht_phasor.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ht_phasor', '/ht_phasor', keyArgs] as const
}

export function getHtPhasorQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ht_phasor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ht_phasor.get>>['error'], null>,
>(options: Parameters<typeof client.ht_phasor.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ht_phasor.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHtPhasorQueryKey>
  >({
    queryKey: getHtPhasorQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ht_phasor.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHtPhasor<
  TData = Extract<Awaited<ReturnType<typeof client.ht_phasor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ht_phasor.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ht_phasor.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHtPhasorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ht_phasor.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getHtPhasorQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHtPhasor<
  TData = Extract<Awaited<ReturnType<typeof client.ht_phasor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ht_phasor.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ht_phasor.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHtPhasorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ht_phasor.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getHtPhasorQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHtSineQueryKey(options: Parameters<typeof client.ht_sine.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ht_sine', '/ht_sine', keyArgs] as const
}

export function getHtSineQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ht_sine.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ht_sine.get>>['error'], null>,
>(options: Parameters<typeof client.ht_sine.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ht_sine.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHtSineQueryKey>
  >({
    queryKey: getHtSineQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ht_sine.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHtSine<
  TData = Extract<Awaited<ReturnType<typeof client.ht_sine.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ht_sine.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ht_sine.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHtSineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ht_sine.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getHtSineQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHtSine<
  TData = Extract<Awaited<ReturnType<typeof client.ht_sine.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ht_sine.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ht_sine.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHtSineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ht_sine.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getHtSineQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHtTrendlineQueryKey(options: Parameters<typeof client.ht_trendline.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ht_trendline', '/ht_trendline', keyArgs] as const
}

export function getHtTrendlineQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ht_trendline.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ht_trendline.get>>['error'], null>,
>(options: Parameters<typeof client.ht_trendline.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ht_trendline.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHtTrendlineQueryKey>
  >({
    queryKey: getHtTrendlineQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ht_trendline.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHtTrendline<
  TData = Extract<Awaited<ReturnType<typeof client.ht_trendline.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ht_trendline.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ht_trendline.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHtTrendlineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ht_trendline.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getHtTrendlineQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHtTrendline<
  TData = Extract<Awaited<ReturnType<typeof client.ht_trendline.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ht_trendline.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ht_trendline.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHtTrendlineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ht_trendline.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getHtTrendlineQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHtTrendmodeQueryKey(options: Parameters<typeof client.ht_trendmode.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ht_trendmode', '/ht_trendmode', keyArgs] as const
}

export function getHtTrendmodeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ht_trendmode.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ht_trendmode.get>>['error'], null>,
>(options: Parameters<typeof client.ht_trendmode.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ht_trendmode.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHtTrendmodeQueryKey>
  >({
    queryKey: getHtTrendmodeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ht_trendmode.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHtTrendmode<
  TData = Extract<Awaited<ReturnType<typeof client.ht_trendmode.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ht_trendmode.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ht_trendmode.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHtTrendmodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ht_trendmode.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getHtTrendmodeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHtTrendmode<
  TData = Extract<Awaited<ReturnType<typeof client.ht_trendmode.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ht_trendmode.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ht_trendmode.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHtTrendmodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ht_trendmode.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getHtTrendmodeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIchimokuQueryKey(options: Parameters<typeof client.ichimoku.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ichimoku', '/ichimoku', keyArgs] as const
}

export function getIchimokuQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ichimoku.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ichimoku.get>>['error'], null>,
>(options: Parameters<typeof client.ichimoku.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ichimoku.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIchimokuQueryKey>
  >({
    queryKey: getIchimokuQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ichimoku.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIchimoku<
  TData = Extract<Awaited<ReturnType<typeof client.ichimoku.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ichimoku.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ichimoku.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIchimokuQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ichimoku.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getIchimokuQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIchimoku<
  TData = Extract<Awaited<ReturnType<typeof client.ichimoku.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ichimoku.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ichimoku.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIchimokuQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ichimoku.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getIchimokuQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIncomeStatementQueryKey(
  options?: Parameters<typeof client.income_statement.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['income_statement', '/income_statement', keyArgs] as const
}

export function getIncomeStatementQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.income_statement.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.income_statement.get>>['error'], null>,
>(options?: Parameters<typeof client.income_statement.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.income_statement.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIncomeStatementQueryKey>
  >({
    queryKey: getIncomeStatementQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.income_statement.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIncomeStatement<
  TData = Extract<Awaited<ReturnType<typeof client.income_statement.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.income_statement.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.income_statement.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIncomeStatementQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.income_statement.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIncomeStatementQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIncomeStatement<
  TData = Extract<Awaited<ReturnType<typeof client.income_statement.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.income_statement.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.income_statement.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIncomeStatementQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.income_statement.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIncomeStatementQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIncomeStatementConsolidatedQueryKey(
  options?: Parameters<typeof client.income_statement.consolidated.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['income_statement', '/income_statement/consolidated', keyArgs] as const
}

export function getIncomeStatementConsolidatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.income_statement.consolidated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.income_statement.consolidated.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.income_statement.consolidated.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.income_statement.consolidated.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIncomeStatementConsolidatedQueryKey>
  >({
    queryKey: getIncomeStatementConsolidatedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.income_statement.consolidated.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIncomeStatementConsolidated<
  TData = Extract<
    Awaited<ReturnType<typeof client.income_statement.consolidated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.income_statement.consolidated.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.income_statement.consolidated.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIncomeStatementConsolidatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.income_statement.consolidated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIncomeStatementConsolidatedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIncomeStatementConsolidated<
  TData = Extract<
    Awaited<ReturnType<typeof client.income_statement.consolidated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.income_statement.consolidated.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.income_statement.consolidated.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIncomeStatementConsolidatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.income_statement.consolidated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIncomeStatementConsolidatedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInsiderTransactionsQueryKey(
  options?: Parameters<typeof client.insider_transactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['insider_transactions', '/insider_transactions', keyArgs] as const
}

export function getInsiderTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.insider_transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.insider_transactions.get>>['error'], null>,
>(options?: Parameters<typeof client.insider_transactions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.insider_transactions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInsiderTransactionsQueryKey>
  >({
    queryKey: getInsiderTransactionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.insider_transactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInsiderTransactions<
  TData = Extract<
    Awaited<ReturnType<typeof client.insider_transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.insider_transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.insider_transactions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsiderTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.insider_transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInsiderTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInsiderTransactions<
  TData = Extract<
    Awaited<ReturnType<typeof client.insider_transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.insider_transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.insider_transactions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsiderTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.insider_transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInsiderTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInstitutionalHoldersQueryKey(
  options?: Parameters<typeof client.institutional_holders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['institutional_holders', '/institutional_holders', keyArgs] as const
}

export function getInstitutionalHoldersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.institutional_holders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.institutional_holders.get>>['error'], null>,
>(options?: Parameters<typeof client.institutional_holders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.institutional_holders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInstitutionalHoldersQueryKey>
  >({
    queryKey: getInstitutionalHoldersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.institutional_holders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInstitutionalHolders<
  TData = Extract<
    Awaited<ReturnType<typeof client.institutional_holders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.institutional_holders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.institutional_holders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstitutionalHoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.institutional_holders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInstitutionalHoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInstitutionalHolders<
  TData = Extract<
    Awaited<ReturnType<typeof client.institutional_holders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.institutional_holders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.institutional_holders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstitutionalHoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.institutional_holders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInstitutionalHoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInstrumentTypeQueryKey() {
  return ['instrument_type', '/instrument_type'] as const
}

export function getInstrumentTypeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.instrument_type.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.instrument_type.get>>['error'], null>,
>(options?: Parameters<typeof client.instrument_type.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.instrument_type.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInstrumentTypeQueryKey>
  >({
    queryKey: getInstrumentTypeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.instrument_type.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInstrumentType<
  TData = Extract<Awaited<ReturnType<typeof client.instrument_type.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.instrument_type.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.instrument_type.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInstrumentTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.instrument_type.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInstrumentTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInstrumentType<
  TData = Extract<Awaited<ReturnType<typeof client.instrument_type.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.instrument_type.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.instrument_type.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInstrumentTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.instrument_type.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInstrumentTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIntervalsQueryKey() {
  return ['intervals', '/intervals'] as const
}

export function getIntervalsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.intervals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.intervals.get>>['error'], null>,
>(options?: Parameters<typeof client.intervals.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.intervals.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIntervalsQueryKey>
  >({
    queryKey: getIntervalsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.intervals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIntervals<
  TData = Extract<Awaited<ReturnType<typeof client.intervals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.intervals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.intervals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIntervalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.intervals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIntervalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIntervals<
  TData = Extract<Awaited<ReturnType<typeof client.intervals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.intervals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.intervals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIntervalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.intervals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIntervalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIpoCalendarQueryKey(options?: Parameters<typeof client.ipo_calendar.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ipo_calendar', '/ipo_calendar', keyArgs] as const
}

export function getIpoCalendarQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ipo_calendar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipo_calendar.get>>['error'], null>,
>(options?: Parameters<typeof client.ipo_calendar.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ipo_calendar.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpoCalendarQueryKey>
  >({
    queryKey: getIpoCalendarQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ipo_calendar.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIpoCalendar<
  TData = Extract<Awaited<ReturnType<typeof client.ipo_calendar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipo_calendar.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ipo_calendar.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpoCalendarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipo_calendar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpoCalendarQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpoCalendar<
  TData = Extract<Awaited<ReturnType<typeof client.ipo_calendar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipo_calendar.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ipo_calendar.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpoCalendarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipo_calendar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpoCalendarQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getKamaQueryKey(options: Parameters<typeof client.kama.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kama', '/kama', keyArgs] as const
}

export function getKamaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.kama.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kama.get>>['error'], null>,
>(options: Parameters<typeof client.kama.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.kama.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKamaQueryKey>
  >({
    queryKey: getKamaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.kama.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKama<
  TData = Extract<Awaited<ReturnType<typeof client.kama.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kama.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.kama.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getKamaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.kama.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKamaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKama<
  TData = Extract<Awaited<ReturnType<typeof client.kama.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kama.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.kama.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getKamaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.kama.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKamaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getKeltnerQueryKey(options: Parameters<typeof client.keltner.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keltner', '/keltner', keyArgs] as const
}

export function getKeltnerQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.keltner.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keltner.get>>['error'], null>,
>(options: Parameters<typeof client.keltner.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.keltner.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKeltnerQueryKey>
  >({
    queryKey: getKeltnerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.keltner.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKeltner<
  TData = Extract<Awaited<ReturnType<typeof client.keltner.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keltner.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.keltner.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getKeltnerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.keltner.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKeltnerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKeltner<
  TData = Extract<Awaited<ReturnType<typeof client.keltner.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keltner.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.keltner.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getKeltnerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.keltner.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKeltnerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getKeyExecutivesQueryKey(
  options?: Parameters<typeof client.key_executives.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['key_executives', '/key_executives', keyArgs] as const
}

export function getKeyExecutivesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.key_executives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.key_executives.get>>['error'], null>,
>(options?: Parameters<typeof client.key_executives.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.key_executives.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKeyExecutivesQueryKey>
  >({
    queryKey: getKeyExecutivesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.key_executives.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKeyExecutives<
  TData = Extract<Awaited<ReturnType<typeof client.key_executives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.key_executives.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.key_executives.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getKeyExecutivesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.key_executives.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getKeyExecutivesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKeyExecutives<
  TData = Extract<Awaited<ReturnType<typeof client.key_executives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.key_executives.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.key_executives.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getKeyExecutivesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.key_executives.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getKeyExecutivesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getKstQueryKey(options: Parameters<typeof client.kst.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kst', '/kst', keyArgs] as const
}

export function getKstQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.kst.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kst.get>>['error'], null>,
>(options: Parameters<typeof client.kst.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.kst.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKstQueryKey>
  >({
    queryKey: getKstQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.kst.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKst<
  TData = Extract<Awaited<ReturnType<typeof client.kst.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kst.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.kst.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getKstQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.kst.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKstQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKst<
  TData = Extract<Awaited<ReturnType<typeof client.kst.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kst.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.kst.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getKstQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.kst.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKstQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLastChangeEndpointQueryKey(
  params: Parameters<typeof client.last_change>[0],
  options?: Parameters<ReturnType<typeof client.last_change>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['last_change', '/last_change/{endpoint}', params, keyArgs] as const
}

export function getLastChangeEndpointQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.last_change>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.last_change>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.last_change>[0],
  options?: Parameters<ReturnType<typeof client.last_change>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.last_change>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLastChangeEndpointQueryKey>
  >({
    queryKey: getLastChangeEndpointQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .last_change(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLastChangeEndpoint<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.last_change>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.last_change>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.last_change>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.last_change>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLastChangeEndpointQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.last_change>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLastChangeEndpointQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLastChangeEndpoint<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.last_change>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.last_change>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.last_change>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.last_change>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLastChangeEndpointQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.last_change>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLastChangeEndpointQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLinearregQueryKey(options: Parameters<typeof client.linearreg.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['linearreg', '/linearreg', keyArgs] as const
}

export function getLinearregQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.linearreg.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.linearreg.get>>['error'], null>,
>(options: Parameters<typeof client.linearreg.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.linearreg.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLinearregQueryKey>
  >({
    queryKey: getLinearregQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.linearreg.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLinearreg<
  TData = Extract<Awaited<ReturnType<typeof client.linearreg.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.linearreg.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.linearreg.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLinearregQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.linearreg.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getLinearregQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLinearreg<
  TData = Extract<Awaited<ReturnType<typeof client.linearreg.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.linearreg.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.linearreg.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLinearregQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.linearreg.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getLinearregQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLinearregangleQueryKey(
  options: Parameters<typeof client.linearregangle.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['linearregangle', '/linearregangle', keyArgs] as const
}

export function getLinearregangleQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.linearregangle.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.linearregangle.get>>['error'], null>,
>(options: Parameters<typeof client.linearregangle.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.linearregangle.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLinearregangleQueryKey>
  >({
    queryKey: getLinearregangleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.linearregangle.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLinearregangle<
  TData = Extract<Awaited<ReturnType<typeof client.linearregangle.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.linearregangle.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.linearregangle.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLinearregangleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.linearregangle.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getLinearregangleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLinearregangle<
  TData = Extract<Awaited<ReturnType<typeof client.linearregangle.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.linearregangle.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.linearregangle.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLinearregangleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.linearregangle.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getLinearregangleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLinearreginterceptQueryKey(
  options: Parameters<typeof client.linearregintercept.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['linearregintercept', '/linearregintercept', keyArgs] as const
}

export function getLinearreginterceptQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.linearregintercept.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.linearregintercept.get>>['error'], null>,
>(options: Parameters<typeof client.linearregintercept.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.linearregintercept.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLinearreginterceptQueryKey>
  >({
    queryKey: getLinearreginterceptQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.linearregintercept.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLinearregintercept<
  TData = Extract<
    Awaited<ReturnType<typeof client.linearregintercept.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.linearregintercept.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.linearregintercept.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLinearreginterceptQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.linearregintercept.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getLinearreginterceptQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLinearregintercept<
  TData = Extract<
    Awaited<ReturnType<typeof client.linearregintercept.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.linearregintercept.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.linearregintercept.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLinearreginterceptQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.linearregintercept.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getLinearreginterceptQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLinearregslopeQueryKey(
  options: Parameters<typeof client.linearregslope.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['linearregslope', '/linearregslope', keyArgs] as const
}

export function getLinearregslopeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.linearregslope.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.linearregslope.get>>['error'], null>,
>(options: Parameters<typeof client.linearregslope.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.linearregslope.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLinearregslopeQueryKey>
  >({
    queryKey: getLinearregslopeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.linearregslope.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLinearregslope<
  TData = Extract<Awaited<ReturnType<typeof client.linearregslope.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.linearregslope.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.linearregslope.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLinearregslopeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.linearregslope.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getLinearregslopeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLinearregslope<
  TData = Extract<Awaited<ReturnType<typeof client.linearregslope.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.linearregslope.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.linearregslope.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLinearregslopeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.linearregslope.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getLinearregslopeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLnQueryKey(options: Parameters<typeof client.ln.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ln', '/ln', keyArgs] as const
}

export function getLnQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ln.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ln.get>>['error'], null>,
>(options: Parameters<typeof client.ln.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ln.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLnQueryKey>
  >({
    queryKey: getLnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ln.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLn<
  TData = Extract<Awaited<ReturnType<typeof client.ln.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ln.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ln.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ln.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getLnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLn<
  TData = Extract<Awaited<ReturnType<typeof client.ln.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ln.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ln.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ln.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getLnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLog10QueryKey(options: Parameters<typeof client.log10.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['log10', '/log10', keyArgs] as const
}

export function getLog10QueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.log10.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.log10.get>>['error'], null>,
>(options: Parameters<typeof client.log10.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.log10.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLog10QueryKey>
  >({
    queryKey: getLog10QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.log10.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLog10<
  TData = Extract<Awaited<ReturnType<typeof client.log10.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.log10.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.log10.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLog10QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.log10.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getLog10QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLog10<
  TData = Extract<Awaited<ReturnType<typeof client.log10.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.log10.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.log10.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLog10QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.log10.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getLog10QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLogoQueryKey(options: Parameters<typeof client.logo.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logo', '/logo', keyArgs] as const
}

export function getLogoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.logo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logo.get>>['error'], null>,
>(options: Parameters<typeof client.logo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.logo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogoQueryKey>
  >({
    queryKey: getLogoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLogo<
  TData = Extract<Awaited<ReturnType<typeof client.logo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.logo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getLogoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLogo<
  TData = Extract<Awaited<ReturnType<typeof client.logo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.logo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getLogoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMaQueryKey(options: Parameters<typeof client.ma.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ma', '/ma', keyArgs] as const
}

export function getMaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ma.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ma.get>>['error'], null>,
>(options: Parameters<typeof client.ma.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ma.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMaQueryKey>
  >({
    queryKey: getMaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ma.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMa<
  TData = Extract<Awaited<ReturnType<typeof client.ma.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ma.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ma.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ma.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMa<
  TData = Extract<Awaited<ReturnType<typeof client.ma.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ma.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ma.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ma.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMacdQueryKey(options: Parameters<typeof client.macd.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['macd', '/macd', keyArgs] as const
}

export function getMacdQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.macd.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.macd.get>>['error'], null>,
>(options: Parameters<typeof client.macd.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.macd.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMacdQueryKey>
  >({
    queryKey: getMacdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.macd.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMacd<
  TData = Extract<Awaited<ReturnType<typeof client.macd.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.macd.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.macd.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMacdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.macd.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMacdQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMacd<
  TData = Extract<Awaited<ReturnType<typeof client.macd.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.macd.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.macd.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMacdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.macd.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMacdQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMacdSlopeQueryKey(options: Parameters<typeof client.macd_slope.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['macd_slope', '/macd_slope', keyArgs] as const
}

export function getMacdSlopeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.macd_slope.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.macd_slope.get>>['error'], null>,
>(options: Parameters<typeof client.macd_slope.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.macd_slope.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMacdSlopeQueryKey>
  >({
    queryKey: getMacdSlopeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.macd_slope.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMacdSlope<
  TData = Extract<Awaited<ReturnType<typeof client.macd_slope.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.macd_slope.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.macd_slope.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMacdSlopeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.macd_slope.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMacdSlopeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMacdSlope<
  TData = Extract<Awaited<ReturnType<typeof client.macd_slope.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.macd_slope.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.macd_slope.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMacdSlopeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.macd_slope.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMacdSlopeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMacdextQueryKey(options: Parameters<typeof client.macdext.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['macdext', '/macdext', keyArgs] as const
}

export function getMacdextQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.macdext.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.macdext.get>>['error'], null>,
>(options: Parameters<typeof client.macdext.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.macdext.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMacdextQueryKey>
  >({
    queryKey: getMacdextQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.macdext.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMacdext<
  TData = Extract<Awaited<ReturnType<typeof client.macdext.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.macdext.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.macdext.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMacdextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.macdext.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMacdextQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMacdext<
  TData = Extract<Awaited<ReturnType<typeof client.macdext.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.macdext.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.macdext.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMacdextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.macdext.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMacdextQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMamaQueryKey(options: Parameters<typeof client.mama.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mama', '/mama', keyArgs] as const
}

export function getMamaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.mama.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mama.get>>['error'], null>,
>(options: Parameters<typeof client.mama.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.mama.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMamaQueryKey>
  >({
    queryKey: getMamaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mama.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMama<
  TData = Extract<Awaited<ReturnType<typeof client.mama.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mama.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mama.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMamaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.mama.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMamaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMama<
  TData = Extract<Awaited<ReturnType<typeof client.mama.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mama.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mama.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMamaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.mama.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMamaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMarketCapQueryKey(options?: Parameters<typeof client.market_cap.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['market_cap', '/market_cap', keyArgs] as const
}

export function getMarketCapQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.market_cap.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.market_cap.get>>['error'], null>,
>(options?: Parameters<typeof client.market_cap.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.market_cap.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMarketCapQueryKey>
  >({
    queryKey: getMarketCapQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.market_cap.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMarketCap<
  TData = Extract<Awaited<ReturnType<typeof client.market_cap.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.market_cap.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.market_cap.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMarketCapQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.market_cap.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMarketCapQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMarketCap<
  TData = Extract<Awaited<ReturnType<typeof client.market_cap.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.market_cap.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.market_cap.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMarketCapQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.market_cap.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMarketCapQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMarketMoversMarketQueryKey(
  params: Parameters<typeof client.market_movers>[0],
  options?: Parameters<ReturnType<typeof client.market_movers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['market_movers', '/market_movers/{market}', params, keyArgs] as const
}

export function getMarketMoversMarketQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.market_movers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.market_movers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.market_movers>[0],
  options?: Parameters<ReturnType<typeof client.market_movers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.market_movers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketMoversMarketQueryKey>
  >({
    queryKey: getMarketMoversMarketQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .market_movers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMarketMoversMarket<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.market_movers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.market_movers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.market_movers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.market_movers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketMoversMarketQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.market_movers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMarketMoversMarketQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMarketMoversMarket<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.market_movers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.market_movers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.market_movers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.market_movers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketMoversMarketQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.market_movers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMarketMoversMarketQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMarketStateQueryKey(options?: Parameters<typeof client.market_state.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['market_state', '/market_state', keyArgs] as const
}

export function getMarketStateQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.market_state.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.market_state.get>>['error'], null>,
>(options?: Parameters<typeof client.market_state.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.market_state.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMarketStateQueryKey>
  >({
    queryKey: getMarketStateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.market_state.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMarketState<
  TData = Extract<Awaited<ReturnType<typeof client.market_state.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.market_state.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.market_state.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMarketStateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.market_state.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMarketStateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMarketState<
  TData = Extract<Awaited<ReturnType<typeof client.market_state.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.market_state.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.market_state.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMarketStateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.market_state.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMarketStateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMaxQueryKey(options: Parameters<typeof client.max.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['max', '/max', keyArgs] as const
}

export function getMaxQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.max.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.max.get>>['error'], null>,
>(options: Parameters<typeof client.max.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.max.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMaxQueryKey>
  >({
    queryKey: getMaxQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.max.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMax<
  TData = Extract<Awaited<ReturnType<typeof client.max.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.max.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.max.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMaxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.max.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMaxQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMax<
  TData = Extract<Awaited<ReturnType<typeof client.max.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.max.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.max.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMaxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.max.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMaxQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMaxindexQueryKey(options: Parameters<typeof client.maxindex.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['maxindex', '/maxindex', keyArgs] as const
}

export function getMaxindexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.maxindex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.maxindex.get>>['error'], null>,
>(options: Parameters<typeof client.maxindex.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.maxindex.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMaxindexQueryKey>
  >({
    queryKey: getMaxindexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.maxindex.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMaxindex<
  TData = Extract<Awaited<ReturnType<typeof client.maxindex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.maxindex.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.maxindex.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMaxindexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.maxindex.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMaxindexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMaxindex<
  TData = Extract<Awaited<ReturnType<typeof client.maxindex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.maxindex.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.maxindex.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMaxindexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.maxindex.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMaxindexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMcginleyDynamicQueryKey(
  options: Parameters<typeof client.mcginley_dynamic.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mcginley_dynamic', '/mcginley_dynamic', keyArgs] as const
}

export function getMcginleyDynamicQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.mcginley_dynamic.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mcginley_dynamic.get>>['error'], null>,
>(options: Parameters<typeof client.mcginley_dynamic.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.mcginley_dynamic.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMcginleyDynamicQueryKey>
  >({
    queryKey: getMcginleyDynamicQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mcginley_dynamic.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMcginleyDynamic<
  TData = Extract<Awaited<ReturnType<typeof client.mcginley_dynamic.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mcginley_dynamic.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mcginley_dynamic.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMcginleyDynamicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.mcginley_dynamic.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMcginleyDynamicQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMcginleyDynamic<
  TData = Extract<Awaited<ReturnType<typeof client.mcginley_dynamic.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mcginley_dynamic.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mcginley_dynamic.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMcginleyDynamicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.mcginley_dynamic.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMcginleyDynamicQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMedpriceQueryKey(options: Parameters<typeof client.medprice.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['medprice', '/medprice', keyArgs] as const
}

export function getMedpriceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.medprice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.medprice.get>>['error'], null>,
>(options: Parameters<typeof client.medprice.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.medprice.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMedpriceQueryKey>
  >({
    queryKey: getMedpriceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.medprice.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMedprice<
  TData = Extract<Awaited<ReturnType<typeof client.medprice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.medprice.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.medprice.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMedpriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.medprice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMedpriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMedprice<
  TData = Extract<Awaited<ReturnType<typeof client.medprice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.medprice.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.medprice.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMedpriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.medprice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMedpriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMfiQueryKey(options: Parameters<typeof client.mfi.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mfi', '/mfi', keyArgs] as const
}

export function getMfiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.mfi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mfi.get>>['error'], null>,
>(options: Parameters<typeof client.mfi.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.mfi.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMfiQueryKey>
  >({
    queryKey: getMfiQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mfi.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMfi<
  TData = Extract<Awaited<ReturnType<typeof client.mfi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mfi.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mfi.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMfiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.mfi.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMfiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMfi<
  TData = Extract<Awaited<ReturnType<typeof client.mfi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mfi.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mfi.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMfiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.mfi.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMfiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMidpointQueryKey(options: Parameters<typeof client.midpoint.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['midpoint', '/midpoint', keyArgs] as const
}

export function getMidpointQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.midpoint.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.midpoint.get>>['error'], null>,
>(options: Parameters<typeof client.midpoint.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.midpoint.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMidpointQueryKey>
  >({
    queryKey: getMidpointQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.midpoint.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMidpoint<
  TData = Extract<Awaited<ReturnType<typeof client.midpoint.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.midpoint.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.midpoint.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMidpointQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.midpoint.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMidpointQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMidpoint<
  TData = Extract<Awaited<ReturnType<typeof client.midpoint.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.midpoint.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.midpoint.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMidpointQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.midpoint.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMidpointQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMidpriceQueryKey(options: Parameters<typeof client.midprice.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['midprice', '/midprice', keyArgs] as const
}

export function getMidpriceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.midprice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.midprice.get>>['error'], null>,
>(options: Parameters<typeof client.midprice.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.midprice.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMidpriceQueryKey>
  >({
    queryKey: getMidpriceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.midprice.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMidprice<
  TData = Extract<Awaited<ReturnType<typeof client.midprice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.midprice.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.midprice.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMidpriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.midprice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMidpriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMidprice<
  TData = Extract<Awaited<ReturnType<typeof client.midprice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.midprice.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.midprice.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMidpriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.midprice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMidpriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMinQueryKey(options: Parameters<typeof client.min.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['min', '/min', keyArgs] as const
}

export function getMinQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.min.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.min.get>>['error'], null>,
>(options: Parameters<typeof client.min.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.min.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMinQueryKey>
  >({
    queryKey: getMinQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.min.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMin<
  TData = Extract<Awaited<ReturnType<typeof client.min.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.min.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.min.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMinQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.min.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMinQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMin<
  TData = Extract<Awaited<ReturnType<typeof client.min.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.min.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.min.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMinQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.min.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMinQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMinindexQueryKey(options: Parameters<typeof client.minindex.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['minindex', '/minindex', keyArgs] as const
}

export function getMinindexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.minindex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.minindex.get>>['error'], null>,
>(options: Parameters<typeof client.minindex.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.minindex.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMinindexQueryKey>
  >({
    queryKey: getMinindexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.minindex.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMinindex<
  TData = Extract<Awaited<ReturnType<typeof client.minindex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.minindex.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.minindex.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMinindexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.minindex.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMinindexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMinindex<
  TData = Extract<Awaited<ReturnType<typeof client.minindex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.minindex.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.minindex.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMinindexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.minindex.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMinindexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMinmaxQueryKey(options: Parameters<typeof client.minmax.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['minmax', '/minmax', keyArgs] as const
}

export function getMinmaxQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.minmax.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.minmax.get>>['error'], null>,
>(options: Parameters<typeof client.minmax.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.minmax.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMinmaxQueryKey>
  >({
    queryKey: getMinmaxQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.minmax.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMinmax<
  TData = Extract<Awaited<ReturnType<typeof client.minmax.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.minmax.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.minmax.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMinmaxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.minmax.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMinmaxQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMinmax<
  TData = Extract<Awaited<ReturnType<typeof client.minmax.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.minmax.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.minmax.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMinmaxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.minmax.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMinmaxQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMinmaxindexQueryKey(options: Parameters<typeof client.minmaxindex.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['minmaxindex', '/minmaxindex', keyArgs] as const
}

export function getMinmaxindexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.minmaxindex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.minmaxindex.get>>['error'], null>,
>(options: Parameters<typeof client.minmaxindex.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.minmaxindex.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMinmaxindexQueryKey>
  >({
    queryKey: getMinmaxindexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.minmaxindex.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMinmaxindex<
  TData = Extract<Awaited<ReturnType<typeof client.minmaxindex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.minmaxindex.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.minmaxindex.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMinmaxindexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.minmaxindex.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMinmaxindexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMinmaxindex<
  TData = Extract<Awaited<ReturnType<typeof client.minmaxindex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.minmaxindex.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.minmaxindex.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMinmaxindexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.minmaxindex.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMinmaxindexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMinusDiQueryKey(options: Parameters<typeof client.minus_di.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['minus_di', '/minus_di', keyArgs] as const
}

export function getMinusDiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.minus_di.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.minus_di.get>>['error'], null>,
>(options: Parameters<typeof client.minus_di.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.minus_di.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMinusDiQueryKey>
  >({
    queryKey: getMinusDiQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.minus_di.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMinusDi<
  TData = Extract<Awaited<ReturnType<typeof client.minus_di.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.minus_di.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.minus_di.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMinusDiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.minus_di.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMinusDiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMinusDi<
  TData = Extract<Awaited<ReturnType<typeof client.minus_di.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.minus_di.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.minus_di.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMinusDiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.minus_di.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMinusDiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMinusDmQueryKey(options: Parameters<typeof client.minus_dm.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['minus_dm', '/minus_dm', keyArgs] as const
}

export function getMinusDmQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.minus_dm.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.minus_dm.get>>['error'], null>,
>(options: Parameters<typeof client.minus_dm.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.minus_dm.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMinusDmQueryKey>
  >({
    queryKey: getMinusDmQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.minus_dm.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMinusDm<
  TData = Extract<Awaited<ReturnType<typeof client.minus_dm.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.minus_dm.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.minus_dm.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMinusDmQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.minus_dm.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMinusDmQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMinusDm<
  TData = Extract<Awaited<ReturnType<typeof client.minus_dm.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.minus_dm.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.minus_dm.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMinusDmQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.minus_dm.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMinusDmQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMomQueryKey(options: Parameters<typeof client.mom.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mom', '/mom', keyArgs] as const
}

export function getMomQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.mom.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mom.get>>['error'], null>,
>(options: Parameters<typeof client.mom.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.mom.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMomQueryKey>
  >({
    queryKey: getMomQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mom.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMom<
  TData = Extract<Awaited<ReturnType<typeof client.mom.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mom.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mom.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.mom.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMomQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMom<
  TData = Extract<Awaited<ReturnType<typeof client.mom.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mom.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mom.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.mom.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMomQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMoneyMarketFundsListQueryKey(
  options?: Parameters<typeof client.money_market_funds.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['money_market_funds', '/money_market_funds/list', keyArgs] as const
}

export function getMoneyMarketFundsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.money_market_funds.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.money_market_funds.list.get>>['error'], null>,
>(options?: Parameters<typeof client.money_market_funds.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.money_market_funds.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMoneyMarketFundsListQueryKey>
  >({
    queryKey: getMoneyMarketFundsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.money_market_funds.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMoneyMarketFundsList<
  TData = Extract<
    Awaited<ReturnType<typeof client.money_market_funds.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.money_market_funds.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.money_market_funds.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoneyMarketFundsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.money_market_funds.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMoneyMarketFundsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMoneyMarketFundsList<
  TData = Extract<
    Awaited<ReturnType<typeof client.money_market_funds.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.money_market_funds.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.money_market_funds.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoneyMarketFundsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.money_market_funds.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMoneyMarketFundsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMoneyMarketFundsWorldQueryKey(
  options?: Parameters<typeof client.money_market_funds.world.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['money_market_funds', '/money_market_funds/world', keyArgs] as const
}

export function getMoneyMarketFundsWorldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.money_market_funds.world.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.money_market_funds.world.get>>['error'], null>,
>(options?: Parameters<typeof client.money_market_funds.world.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.money_market_funds.world.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMoneyMarketFundsWorldQueryKey>
  >({
    queryKey: getMoneyMarketFundsWorldQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.money_market_funds.world.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMoneyMarketFundsWorld<
  TData = Extract<
    Awaited<ReturnType<typeof client.money_market_funds.world.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.money_market_funds.world.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.money_market_funds.world.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoneyMarketFundsWorldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.money_market_funds.world.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMoneyMarketFundsWorldQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMoneyMarketFundsWorld<
  TData = Extract<
    Awaited<ReturnType<typeof client.money_market_funds.world.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.money_market_funds.world.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.money_market_funds.world.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoneyMarketFundsWorldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.money_market_funds.world.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMoneyMarketFundsWorldQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMultQueryKey(options: Parameters<typeof client.mult.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mult', '/mult', keyArgs] as const
}

export function getMultQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.mult.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mult.get>>['error'], null>,
>(options: Parameters<typeof client.mult.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.mult.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMultQueryKey>
  >({
    queryKey: getMultQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mult.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMult<
  TData = Extract<Awaited<ReturnType<typeof client.mult.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mult.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mult.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMultQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.mult.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMultQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMult<
  TData = Extract<Awaited<ReturnType<typeof client.mult.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mult.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mult.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMultQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.mult.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMultQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMutualFundsFamilyQueryKey(
  options?: Parameters<typeof client.mutual_funds.family.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mutual_funds', '/mutual_funds/family', keyArgs] as const
}

export function getMutualFundsFamilyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.family.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mutual_funds.family.get>>['error'], null>,
>(options?: Parameters<typeof client.mutual_funds.family.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.mutual_funds.family.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMutualFundsFamilyQueryKey>
  >({
    queryKey: getMutualFundsFamilyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mutual_funds.family.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMutualFundsFamily<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.family.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mutual_funds.family.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mutual_funds.family.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMutualFundsFamilyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.family.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMutualFundsFamilyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMutualFundsFamily<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.family.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mutual_funds.family.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mutual_funds.family.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMutualFundsFamilyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.family.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMutualFundsFamilyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMutualFundsListQueryKey(
  options?: Parameters<typeof client.mutual_funds.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mutual_funds', '/mutual_funds/list', keyArgs] as const
}

export function getMutualFundsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mutual_funds.list.get>>['error'], null>,
>(options?: Parameters<typeof client.mutual_funds.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.mutual_funds.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMutualFundsListQueryKey>
  >({
    queryKey: getMutualFundsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mutual_funds.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMutualFundsList<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mutual_funds.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mutual_funds.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMutualFundsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMutualFundsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMutualFundsList<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mutual_funds.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mutual_funds.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMutualFundsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMutualFundsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMutualFundsTypeQueryKey(
  options?: Parameters<typeof client.mutual_funds.type.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mutual_funds', '/mutual_funds/type', keyArgs] as const
}

export function getMutualFundsTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.type.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mutual_funds.type.get>>['error'], null>,
>(options?: Parameters<typeof client.mutual_funds.type.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.mutual_funds.type.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMutualFundsTypeQueryKey>
  >({
    queryKey: getMutualFundsTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mutual_funds.type.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMutualFundsType<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.type.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mutual_funds.type.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mutual_funds.type.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMutualFundsTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.type.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMutualFundsTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMutualFundsType<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.type.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mutual_funds.type.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mutual_funds.type.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMutualFundsTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.type.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMutualFundsTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMutualFundsWorldQueryKey(
  options?: Parameters<typeof client.mutual_funds.world.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mutual_funds', '/mutual_funds/world', keyArgs] as const
}

export function getMutualFundsWorldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.world.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mutual_funds.world.get>>['error'], null>,
>(options?: Parameters<typeof client.mutual_funds.world.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.mutual_funds.world.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMutualFundsWorldQueryKey>
  >({
    queryKey: getMutualFundsWorldQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mutual_funds.world.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMutualFundsWorld<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.world.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mutual_funds.world.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mutual_funds.world.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMutualFundsWorldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.world.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMutualFundsWorldQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMutualFundsWorld<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.world.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mutual_funds.world.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mutual_funds.world.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMutualFundsWorldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.world.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMutualFundsWorldQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMutualFundsWorldCompositionQueryKey(
  options?: Parameters<typeof client.mutual_funds.world.composition.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mutual_funds', '/mutual_funds/world/composition', keyArgs] as const
}

export function getMutualFundsWorldCompositionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.world.composition.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mutual_funds.world.composition.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.mutual_funds.world.composition.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.mutual_funds.world.composition.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMutualFundsWorldCompositionQueryKey>
  >({
    queryKey: getMutualFundsWorldCompositionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mutual_funds.world.composition.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMutualFundsWorldComposition<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.world.composition.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mutual_funds.world.composition.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mutual_funds.world.composition.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMutualFundsWorldCompositionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.world.composition.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMutualFundsWorldCompositionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMutualFundsWorldComposition<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.world.composition.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mutual_funds.world.composition.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mutual_funds.world.composition.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMutualFundsWorldCompositionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.world.composition.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMutualFundsWorldCompositionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMutualFundsWorldPerformanceQueryKey(
  options?: Parameters<typeof client.mutual_funds.world.performance.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mutual_funds', '/mutual_funds/world/performance', keyArgs] as const
}

export function getMutualFundsWorldPerformanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.world.performance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mutual_funds.world.performance.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.mutual_funds.world.performance.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.mutual_funds.world.performance.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMutualFundsWorldPerformanceQueryKey>
  >({
    queryKey: getMutualFundsWorldPerformanceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mutual_funds.world.performance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMutualFundsWorldPerformance<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.world.performance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mutual_funds.world.performance.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mutual_funds.world.performance.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMutualFundsWorldPerformanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.world.performance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMutualFundsWorldPerformanceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMutualFundsWorldPerformance<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.world.performance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mutual_funds.world.performance.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mutual_funds.world.performance.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMutualFundsWorldPerformanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.world.performance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMutualFundsWorldPerformanceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMutualFundsWorldPurchaseInfoQueryKey(
  options?: Parameters<typeof client.mutual_funds.world.purchase_info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mutual_funds', '/mutual_funds/world/purchase_info', keyArgs] as const
}

export function getMutualFundsWorldPurchaseInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.world.purchase_info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mutual_funds.world.purchase_info.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.mutual_funds.world.purchase_info.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.mutual_funds.world.purchase_info.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMutualFundsWorldPurchaseInfoQueryKey>
  >({
    queryKey: getMutualFundsWorldPurchaseInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mutual_funds.world.purchase_info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMutualFundsWorldPurchaseInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.world.purchase_info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mutual_funds.world.purchase_info.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mutual_funds.world.purchase_info.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMutualFundsWorldPurchaseInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.world.purchase_info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMutualFundsWorldPurchaseInfoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMutualFundsWorldPurchaseInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.world.purchase_info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mutual_funds.world.purchase_info.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mutual_funds.world.purchase_info.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMutualFundsWorldPurchaseInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.world.purchase_info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMutualFundsWorldPurchaseInfoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMutualFundsWorldRatingsQueryKey(
  options?: Parameters<typeof client.mutual_funds.world.ratings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mutual_funds', '/mutual_funds/world/ratings', keyArgs] as const
}

export function getMutualFundsWorldRatingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.world.ratings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mutual_funds.world.ratings.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.mutual_funds.world.ratings.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.mutual_funds.world.ratings.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMutualFundsWorldRatingsQueryKey>
  >({
    queryKey: getMutualFundsWorldRatingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mutual_funds.world.ratings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMutualFundsWorldRatings<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.world.ratings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mutual_funds.world.ratings.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mutual_funds.world.ratings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMutualFundsWorldRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.world.ratings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMutualFundsWorldRatingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMutualFundsWorldRatings<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.world.ratings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mutual_funds.world.ratings.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mutual_funds.world.ratings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMutualFundsWorldRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.world.ratings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMutualFundsWorldRatingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMutualFundsWorldRiskQueryKey(
  options?: Parameters<typeof client.mutual_funds.world.risk.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mutual_funds', '/mutual_funds/world/risk', keyArgs] as const
}

export function getMutualFundsWorldRiskQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.world.risk.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mutual_funds.world.risk.get>>['error'], null>,
>(options?: Parameters<typeof client.mutual_funds.world.risk.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.mutual_funds.world.risk.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMutualFundsWorldRiskQueryKey>
  >({
    queryKey: getMutualFundsWorldRiskQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mutual_funds.world.risk.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMutualFundsWorldRisk<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.world.risk.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mutual_funds.world.risk.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mutual_funds.world.risk.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMutualFundsWorldRiskQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.world.risk.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMutualFundsWorldRiskQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMutualFundsWorldRisk<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.world.risk.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mutual_funds.world.risk.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mutual_funds.world.risk.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMutualFundsWorldRiskQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.world.risk.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMutualFundsWorldRiskQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMutualFundsWorldSummaryQueryKey(
  options?: Parameters<typeof client.mutual_funds.world.summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mutual_funds', '/mutual_funds/world/summary', keyArgs] as const
}

export function getMutualFundsWorldSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.world.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mutual_funds.world.summary.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.mutual_funds.world.summary.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.mutual_funds.world.summary.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMutualFundsWorldSummaryQueryKey>
  >({
    queryKey: getMutualFundsWorldSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mutual_funds.world.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMutualFundsWorldSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.world.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mutual_funds.world.summary.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mutual_funds.world.summary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMutualFundsWorldSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.world.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMutualFundsWorldSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMutualFundsWorldSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.world.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mutual_funds.world.summary.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mutual_funds.world.summary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMutualFundsWorldSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.world.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMutualFundsWorldSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMutualFundsWorldSustainabilityQueryKey(
  options?: Parameters<typeof client.mutual_funds.world.sustainability.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mutual_funds', '/mutual_funds/world/sustainability', keyArgs] as const
}

export function getMutualFundsWorldSustainabilityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.world.sustainability.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mutual_funds.world.sustainability.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.mutual_funds.world.sustainability.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.mutual_funds.world.sustainability.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMutualFundsWorldSustainabilityQueryKey>
  >({
    queryKey: getMutualFundsWorldSustainabilityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mutual_funds.world.sustainability.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMutualFundsWorldSustainability<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.world.sustainability.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mutual_funds.world.sustainability.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mutual_funds.world.sustainability.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMutualFundsWorldSustainabilityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.world.sustainability.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMutualFundsWorldSustainabilityQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMutualFundsWorldSustainability<
  TData = Extract<
    Awaited<ReturnType<typeof client.mutual_funds.world.sustainability.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.mutual_funds.world.sustainability.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mutual_funds.world.sustainability.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMutualFundsWorldSustainabilityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.world.sustainability.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMutualFundsWorldSustainabilityQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNatrQueryKey(options: Parameters<typeof client.natr.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['natr', '/natr', keyArgs] as const
}

export function getNatrQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.natr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.natr.get>>['error'], null>,
>(options: Parameters<typeof client.natr.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.natr.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNatrQueryKey>
  >({
    queryKey: getNatrQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.natr.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNatr<
  TData = Extract<Awaited<ReturnType<typeof client.natr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.natr.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.natr.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNatrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.natr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNatrQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNatr<
  TData = Extract<Awaited<ReturnType<typeof client.natr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.natr.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.natr.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNatrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.natr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNatrQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getObvQueryKey(options: Parameters<typeof client.obv.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['obv', '/obv', keyArgs] as const
}

export function getObvQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.obv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.obv.get>>['error'], null>,
>(options: Parameters<typeof client.obv.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.obv.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getObvQueryKey>
  >({
    queryKey: getObvQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.obv.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useObv<
  TData = Extract<Awaited<ReturnType<typeof client.obv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.obv.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.obv.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getObvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.obv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getObvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseObv<
  TData = Extract<Awaited<ReturnType<typeof client.obv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.obv.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.obv.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getObvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.obv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getObvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPercentBQueryKey(options: Parameters<typeof client.percent_b.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['percent_b', '/percent_b', keyArgs] as const
}

export function getPercentBQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.percent_b.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.percent_b.get>>['error'], null>,
>(options: Parameters<typeof client.percent_b.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.percent_b.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPercentBQueryKey>
  >({
    queryKey: getPercentBQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.percent_b.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePercentB<
  TData = Extract<Awaited<ReturnType<typeof client.percent_b.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.percent_b.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.percent_b.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPercentBQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.percent_b.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPercentBQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePercentB<
  TData = Extract<Awaited<ReturnType<typeof client.percent_b.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.percent_b.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.percent_b.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPercentBQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.percent_b.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPercentBQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPivotPointsHlQueryKey(
  options: Parameters<typeof client.pivot_points_hl.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pivot_points_hl', '/pivot_points_hl', keyArgs] as const
}

export function getPivotPointsHlQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.pivot_points_hl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pivot_points_hl.get>>['error'], null>,
>(options: Parameters<typeof client.pivot_points_hl.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pivot_points_hl.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPivotPointsHlQueryKey>
  >({
    queryKey: getPivotPointsHlQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pivot_points_hl.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePivotPointsHl<
  TData = Extract<Awaited<ReturnType<typeof client.pivot_points_hl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pivot_points_hl.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pivot_points_hl.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPivotPointsHlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pivot_points_hl.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPivotPointsHlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePivotPointsHl<
  TData = Extract<Awaited<ReturnType<typeof client.pivot_points_hl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pivot_points_hl.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pivot_points_hl.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPivotPointsHlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pivot_points_hl.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPivotPointsHlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPlusDiQueryKey(options: Parameters<typeof client.plus_di.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plus_di', '/plus_di', keyArgs] as const
}

export function getPlusDiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.plus_di.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plus_di.get>>['error'], null>,
>(options: Parameters<typeof client.plus_di.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.plus_di.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlusDiQueryKey>
  >({
    queryKey: getPlusDiQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.plus_di.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePlusDi<
  TData = Extract<Awaited<ReturnType<typeof client.plus_di.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plus_di.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.plus_di.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlusDiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.plus_di.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPlusDiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlusDi<
  TData = Extract<Awaited<ReturnType<typeof client.plus_di.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plus_di.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.plus_di.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlusDiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.plus_di.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPlusDiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPlusDmQueryKey(options: Parameters<typeof client.plus_dm.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plus_dm', '/plus_dm', keyArgs] as const
}

export function getPlusDmQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.plus_dm.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plus_dm.get>>['error'], null>,
>(options: Parameters<typeof client.plus_dm.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.plus_dm.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlusDmQueryKey>
  >({
    queryKey: getPlusDmQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.plus_dm.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePlusDm<
  TData = Extract<Awaited<ReturnType<typeof client.plus_dm.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plus_dm.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.plus_dm.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlusDmQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.plus_dm.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPlusDmQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlusDm<
  TData = Extract<Awaited<ReturnType<typeof client.plus_dm.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plus_dm.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.plus_dm.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlusDmQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.plus_dm.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPlusDmQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPpoQueryKey(options: Parameters<typeof client.ppo.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ppo', '/ppo', keyArgs] as const
}

export function getPpoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ppo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppo.get>>['error'], null>,
>(options: Parameters<typeof client.ppo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ppo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPpoQueryKey>
  >({
    queryKey: getPpoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ppo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePpo<
  TData = Extract<Awaited<ReturnType<typeof client.ppo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ppo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPpoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ppo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPpoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePpo<
  TData = Extract<Awaited<ReturnType<typeof client.ppo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ppo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPpoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ppo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPpoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPressReleasesQueryKey(
  options?: Parameters<typeof client.press_releases.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['press_releases', '/press_releases', keyArgs] as const
}

export function getPressReleasesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.press_releases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.press_releases.get>>['error'], null>,
>(options?: Parameters<typeof client.press_releases.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.press_releases.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPressReleasesQueryKey>
  >({
    queryKey: getPressReleasesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.press_releases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePressReleases<
  TData = Extract<Awaited<ReturnType<typeof client.press_releases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.press_releases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.press_releases.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPressReleasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.press_releases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPressReleasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePressReleases<
  TData = Extract<Awaited<ReturnType<typeof client.press_releases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.press_releases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.press_releases.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPressReleasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.press_releases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPressReleasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPriceQueryKey(options?: Parameters<typeof client.price.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['price', '/price', keyArgs] as const
}

export function getPriceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.price.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.price.get>>['error'], null>,
>(options?: Parameters<typeof client.price.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.price.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPriceQueryKey>
  >({
    queryKey: getPriceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.price.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePrice<
  TData = Extract<Awaited<ReturnType<typeof client.price.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.price.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.price.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.price.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePrice<
  TData = Extract<Awaited<ReturnType<typeof client.price.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.price.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.price.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.price.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPriceTargetQueryKey(options?: Parameters<typeof client.price_target.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['price_target', '/price_target', keyArgs] as const
}

export function getPriceTargetQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.price_target.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.price_target.get>>['error'], null>,
>(options?: Parameters<typeof client.price_target.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.price_target.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPriceTargetQueryKey>
  >({
    queryKey: getPriceTargetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.price_target.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePriceTarget<
  TData = Extract<Awaited<ReturnType<typeof client.price_target.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.price_target.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.price_target.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPriceTargetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.price_target.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPriceTargetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePriceTarget<
  TData = Extract<Awaited<ReturnType<typeof client.price_target.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.price_target.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.price_target.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPriceTargetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.price_target.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPriceTargetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProfileQueryKey(options?: Parameters<typeof client.profile.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['profile', '/profile', keyArgs] as const
}

export function getProfileQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.profile.get>>['error'], null>,
>(options?: Parameters<typeof client.profile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProfileQueryKey>
  >({
    queryKey: getProfileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProfile<
  TData = Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProfile<
  TData = Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getQuoteQueryKey(options?: Parameters<typeof client.quote.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote', keyArgs] as const
}

export function getQuoteQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.quote.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quote.get>>['error'], null>,
>(options?: Parameters<typeof client.quote.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.quote.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQuoteQueryKey>
  >({
    queryKey: getQuoteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.quote.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useQuote<
  TData = Extract<Awaited<ReturnType<typeof client.quote.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quote.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.quote.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQuoteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quote.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getQuoteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseQuote<
  TData = Extract<Awaited<ReturnType<typeof client.quote.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quote.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.quote.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQuoteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quote.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getQuoteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRecommendationsQueryKey(
  options?: Parameters<typeof client.recommendations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recommendations', '/recommendations', keyArgs] as const
}

export function getRecommendationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.recommendations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.get>>['error'], null>,
>(options?: Parameters<typeof client.recommendations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recommendations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecommendationsQueryKey>
  >({
    queryKey: getRecommendationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recommendations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRecommendations<
  TData = Extract<Awaited<ReturnType<typeof client.recommendations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.recommendations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRecommendationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recommendations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRecommendationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRecommendations<
  TData = Extract<Awaited<ReturnType<typeof client.recommendations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.recommendations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRecommendationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recommendations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRecommendationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRevenueEstimateQueryKey(
  options?: Parameters<typeof client.revenue_estimate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['revenue_estimate', '/revenue_estimate', keyArgs] as const
}

export function getRevenueEstimateQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.revenue_estimate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.revenue_estimate.get>>['error'], null>,
>(options?: Parameters<typeof client.revenue_estimate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.revenue_estimate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRevenueEstimateQueryKey>
  >({
    queryKey: getRevenueEstimateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.revenue_estimate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRevenueEstimate<
  TData = Extract<Awaited<ReturnType<typeof client.revenue_estimate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.revenue_estimate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.revenue_estimate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRevenueEstimateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.revenue_estimate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRevenueEstimateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRevenueEstimate<
  TData = Extract<Awaited<ReturnType<typeof client.revenue_estimate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.revenue_estimate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.revenue_estimate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRevenueEstimateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.revenue_estimate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRevenueEstimateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRocQueryKey(options: Parameters<typeof client.roc.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['roc', '/roc', keyArgs] as const
}

export function getRocQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.roc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roc.get>>['error'], null>,
>(options: Parameters<typeof client.roc.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.roc.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRocQueryKey>
  >({
    queryKey: getRocQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.roc.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRoc<
  TData = Extract<Awaited<ReturnType<typeof client.roc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roc.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.roc.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRocQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.roc.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRocQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRoc<
  TData = Extract<Awaited<ReturnType<typeof client.roc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roc.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.roc.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRocQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.roc.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRocQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRocpQueryKey(options: Parameters<typeof client.rocp.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rocp', '/rocp', keyArgs] as const
}

export function getRocpQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.rocp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rocp.get>>['error'], null>,
>(options: Parameters<typeof client.rocp.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rocp.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRocpQueryKey>
  >({
    queryKey: getRocpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rocp.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRocp<
  TData = Extract<Awaited<ReturnType<typeof client.rocp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rocp.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rocp.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRocpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.rocp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRocpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRocp<
  TData = Extract<Awaited<ReturnType<typeof client.rocp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rocp.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rocp.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRocpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.rocp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRocpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRocrQueryKey(options: Parameters<typeof client.rocr.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rocr', '/rocr', keyArgs] as const
}

export function getRocrQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.rocr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rocr.get>>['error'], null>,
>(options: Parameters<typeof client.rocr.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rocr.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRocrQueryKey>
  >({
    queryKey: getRocrQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rocr.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRocr<
  TData = Extract<Awaited<ReturnType<typeof client.rocr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rocr.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rocr.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRocrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.rocr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRocrQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRocr<
  TData = Extract<Awaited<ReturnType<typeof client.rocr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rocr.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rocr.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRocrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.rocr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRocrQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRocr100QueryKey(options: Parameters<typeof client.rocr100.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rocr100', '/rocr100', keyArgs] as const
}

export function getRocr100QueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.rocr100.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rocr100.get>>['error'], null>,
>(options: Parameters<typeof client.rocr100.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rocr100.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRocr100QueryKey>
  >({
    queryKey: getRocr100QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rocr100.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRocr100<
  TData = Extract<Awaited<ReturnType<typeof client.rocr100.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rocr100.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rocr100.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRocr100QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.rocr100.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRocr100QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRocr100<
  TData = Extract<Awaited<ReturnType<typeof client.rocr100.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rocr100.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rocr100.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRocr100QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.rocr100.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRocr100QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRsiQueryKey(options: Parameters<typeof client.rsi.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rsi', '/rsi', keyArgs] as const
}

export function getRsiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.rsi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rsi.get>>['error'], null>,
>(options: Parameters<typeof client.rsi.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rsi.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRsiQueryKey>
  >({
    queryKey: getRsiQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rsi.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRsi<
  TData = Extract<Awaited<ReturnType<typeof client.rsi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rsi.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rsi.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRsiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.rsi.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRsiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRsi<
  TData = Extract<Awaited<ReturnType<typeof client.rsi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rsi.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rsi.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRsiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.rsi.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRsiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRvolQueryKey(options: Parameters<typeof client.rvol.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rvol', '/rvol', keyArgs] as const
}

export function getRvolQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.rvol.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rvol.get>>['error'], null>,
>(options: Parameters<typeof client.rvol.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rvol.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRvolQueryKey>
  >({
    queryKey: getRvolQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rvol.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRvol<
  TData = Extract<Awaited<ReturnType<typeof client.rvol.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rvol.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rvol.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRvolQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.rvol.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRvolQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRvol<
  TData = Extract<Awaited<ReturnType<typeof client.rvol.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rvol.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rvol.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRvolQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.rvol.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRvolQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSanctionsSourceQueryKey(params: Parameters<typeof client.sanctions>[0]) {
  return ['sanctions', '/sanctions/{source}', params] as const
}

export function getSanctionsSourceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sanctions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sanctions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sanctions>[0],
  options?: Parameters<ReturnType<typeof client.sanctions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sanctions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSanctionsSourceQueryKey>
  >({
    queryKey: getSanctionsSourceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sanctions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSanctionsSource<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sanctions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sanctions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sanctions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sanctions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSanctionsSourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sanctions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSanctionsSourceQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSanctionsSource<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sanctions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sanctions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sanctions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sanctions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSanctionsSourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sanctions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSanctionsSourceQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSarQueryKey(options: Parameters<typeof client.sar.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sar', '/sar', keyArgs] as const
}

export function getSarQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sar.get>>['error'], null>,
>(options: Parameters<typeof client.sar.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sar.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSarQueryKey>
  >({
    queryKey: getSarQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sar.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSar<
  TData = Extract<Awaited<ReturnType<typeof client.sar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sar.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sar.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSarQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSar<
  TData = Extract<Awaited<ReturnType<typeof client.sar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sar.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sar.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSarQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSarextQueryKey(options: Parameters<typeof client.sarext.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sarext', '/sarext', keyArgs] as const
}

export function getSarextQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sarext.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sarext.get>>['error'], null>,
>(options: Parameters<typeof client.sarext.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sarext.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSarextQueryKey>
  >({
    queryKey: getSarextQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sarext.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSarext<
  TData = Extract<Awaited<ReturnType<typeof client.sarext.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sarext.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sarext.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSarextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sarext.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSarextQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSarext<
  TData = Extract<Awaited<ReturnType<typeof client.sarext.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sarext.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sarext.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSarextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sarext.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSarextQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSmaQueryKey(options: Parameters<typeof client.sma.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sma', '/sma', keyArgs] as const
}

export function getSmaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sma.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sma.get>>['error'], null>,
>(options: Parameters<typeof client.sma.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sma.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSmaQueryKey>
  >({
    queryKey: getSmaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sma.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSma<
  TData = Extract<Awaited<ReturnType<typeof client.sma.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sma.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sma.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSmaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sma.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSmaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSma<
  TData = Extract<Awaited<ReturnType<typeof client.sma.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sma.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sma.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSmaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sma.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSmaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSplitsQueryKey(options?: Parameters<typeof client.splits.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['splits', '/splits', keyArgs] as const
}

export function getSplitsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.splits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.splits.get>>['error'], null>,
>(options?: Parameters<typeof client.splits.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.splits.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSplitsQueryKey>
  >({
    queryKey: getSplitsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.splits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSplits<
  TData = Extract<Awaited<ReturnType<typeof client.splits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.splits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.splits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSplitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.splits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSplitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSplits<
  TData = Extract<Awaited<ReturnType<typeof client.splits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.splits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.splits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSplitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.splits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSplitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSplitsCalendarQueryKey(
  options?: Parameters<typeof client.splits_calendar.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['splits_calendar', '/splits_calendar', keyArgs] as const
}

export function getSplitsCalendarQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.splits_calendar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.splits_calendar.get>>['error'], null>,
>(options?: Parameters<typeof client.splits_calendar.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.splits_calendar.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSplitsCalendarQueryKey>
  >({
    queryKey: getSplitsCalendarQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.splits_calendar.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSplitsCalendar<
  TData = Extract<Awaited<ReturnType<typeof client.splits_calendar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.splits_calendar.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.splits_calendar.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSplitsCalendarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.splits_calendar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSplitsCalendarQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSplitsCalendar<
  TData = Extract<Awaited<ReturnType<typeof client.splits_calendar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.splits_calendar.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.splits_calendar.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSplitsCalendarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.splits_calendar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSplitsCalendarQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSqrtQueryKey(options: Parameters<typeof client.sqrt.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sqrt', '/sqrt', keyArgs] as const
}

export function getSqrtQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sqrt.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sqrt.get>>['error'], null>,
>(options: Parameters<typeof client.sqrt.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sqrt.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSqrtQueryKey>
  >({
    queryKey: getSqrtQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sqrt.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSqrt<
  TData = Extract<Awaited<ReturnType<typeof client.sqrt.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sqrt.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sqrt.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSqrtQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sqrt.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSqrtQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSqrt<
  TData = Extract<Awaited<ReturnType<typeof client.sqrt.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sqrt.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sqrt.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSqrtQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sqrt.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSqrtQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatisticsQueryKey(options?: Parameters<typeof client.statistics.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statistics', '/statistics', keyArgs] as const
}

export function getStatisticsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.statistics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.get>>['error'], null>,
>(options?: Parameters<typeof client.statistics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.statistics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatisticsQueryKey>
  >({
    queryKey: getStatisticsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.statistics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatistics<
  TData = Extract<Awaited<ReturnType<typeof client.statistics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.statistics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statistics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatisticsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatistics<
  TData = Extract<Awaited<ReturnType<typeof client.statistics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.statistics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statistics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatisticsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStddevQueryKey(options: Parameters<typeof client.stddev.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stddev', '/stddev', keyArgs] as const
}

export function getStddevQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stddev.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stddev.get>>['error'], null>,
>(options: Parameters<typeof client.stddev.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stddev.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStddevQueryKey>
  >({
    queryKey: getStddevQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stddev.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStddev<
  TData = Extract<Awaited<ReturnType<typeof client.stddev.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stddev.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stddev.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStddevQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stddev.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStddevQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStddev<
  TData = Extract<Awaited<ReturnType<typeof client.stddev.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stddev.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stddev.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStddevQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stddev.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStddevQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStochQueryKey(options: Parameters<typeof client.stoch.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stoch', '/stoch', keyArgs] as const
}

export function getStochQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stoch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stoch.get>>['error'], null>,
>(options: Parameters<typeof client.stoch.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stoch.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStochQueryKey>
  >({
    queryKey: getStochQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stoch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStoch<
  TData = Extract<Awaited<ReturnType<typeof client.stoch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stoch.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stoch.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStochQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stoch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStochQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoch<
  TData = Extract<Awaited<ReturnType<typeof client.stoch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stoch.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stoch.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStochQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stoch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStochQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStochfQueryKey(options: Parameters<typeof client.stochf.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stochf', '/stochf', keyArgs] as const
}

export function getStochfQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stochf.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stochf.get>>['error'], null>,
>(options: Parameters<typeof client.stochf.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stochf.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStochfQueryKey>
  >({
    queryKey: getStochfQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stochf.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStochf<
  TData = Extract<Awaited<ReturnType<typeof client.stochf.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stochf.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stochf.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStochfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stochf.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStochfQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStochf<
  TData = Extract<Awaited<ReturnType<typeof client.stochf.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stochf.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stochf.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStochfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stochf.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStochfQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStochrsiQueryKey(options: Parameters<typeof client.stochrsi.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stochrsi', '/stochrsi', keyArgs] as const
}

export function getStochrsiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stochrsi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stochrsi.get>>['error'], null>,
>(options: Parameters<typeof client.stochrsi.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stochrsi.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStochrsiQueryKey>
  >({
    queryKey: getStochrsiQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stochrsi.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStochrsi<
  TData = Extract<Awaited<ReturnType<typeof client.stochrsi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stochrsi.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stochrsi.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStochrsiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stochrsi.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStochrsiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStochrsi<
  TData = Extract<Awaited<ReturnType<typeof client.stochrsi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stochrsi.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stochrsi.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStochrsiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stochrsi.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStochrsiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStocksQueryKey(options?: Parameters<typeof client.stocks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks', keyArgs] as const
}

export function getStocksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stocks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stocks.get>>['error'], null>,
>(options?: Parameters<typeof client.stocks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stocks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStocksQueryKey>
  >({
    queryKey: getStocksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stocks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStocks<
  TData = Extract<Awaited<ReturnType<typeof client.stocks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stocks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stocks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStocksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStocks<
  TData = Extract<Awaited<ReturnType<typeof client.stocks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stocks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stocks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStocksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSubQueryKey(options: Parameters<typeof client.sub.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sub', '/sub', keyArgs] as const
}

export function getSubQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sub.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sub.get>>['error'], null>,
>(options: Parameters<typeof client.sub.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sub.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSubQueryKey>
  >({
    queryKey: getSubQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sub.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSub<
  TData = Extract<Awaited<ReturnType<typeof client.sub.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sub.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sub.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSubQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sub.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSubQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSub<
  TData = Extract<Awaited<ReturnType<typeof client.sub.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sub.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sub.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSubQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sub.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSubQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSumQueryKey(options: Parameters<typeof client.sum.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sum', '/sum', keyArgs] as const
}

export function getSumQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sum.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sum.get>>['error'], null>,
>(options: Parameters<typeof client.sum.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sum.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSumQueryKey>
  >({
    queryKey: getSumQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sum.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSum<
  TData = Extract<Awaited<ReturnType<typeof client.sum.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sum.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sum.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSumQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sum.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSumQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSum<
  TData = Extract<Awaited<ReturnType<typeof client.sum.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sum.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sum.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSumQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sum.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSumQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSupertrendQueryKey(options: Parameters<typeof client.supertrend.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['supertrend', '/supertrend', keyArgs] as const
}

export function getSupertrendQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.supertrend.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.supertrend.get>>['error'], null>,
>(options: Parameters<typeof client.supertrend.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.supertrend.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSupertrendQueryKey>
  >({
    queryKey: getSupertrendQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.supertrend.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSupertrend<
  TData = Extract<Awaited<ReturnType<typeof client.supertrend.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.supertrend.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.supertrend.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSupertrendQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.supertrend.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSupertrendQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSupertrend<
  TData = Extract<Awaited<ReturnType<typeof client.supertrend.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.supertrend.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.supertrend.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSupertrendQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.supertrend.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSupertrendQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSupertrendHeikinashicandlesQueryKey(
  options: Parameters<typeof client.supertrend_heikinashicandles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['supertrend_heikinashicandles', '/supertrend_heikinashicandles', keyArgs] as const
}

export function getSupertrendHeikinashicandlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.supertrend_heikinashicandles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.supertrend_heikinashicandles.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.supertrend_heikinashicandles.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.supertrend_heikinashicandles.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSupertrendHeikinashicandlesQueryKey>
  >({
    queryKey: getSupertrendHeikinashicandlesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.supertrend_heikinashicandles.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSupertrendHeikinashicandles<
  TData = Extract<
    Awaited<ReturnType<typeof client.supertrend_heikinashicandles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.supertrend_heikinashicandles.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.supertrend_heikinashicandles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSupertrendHeikinashicandlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.supertrend_heikinashicandles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSupertrendHeikinashicandlesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSupertrendHeikinashicandles<
  TData = Extract<
    Awaited<ReturnType<typeof client.supertrend_heikinashicandles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.supertrend_heikinashicandles.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.supertrend_heikinashicandles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSupertrendHeikinashicandlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.supertrend_heikinashicandles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSupertrendHeikinashicandlesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSymbolSearchQueryKey(options: Parameters<typeof client.symbol_search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['symbol_search', '/symbol_search', keyArgs] as const
}

export function getSymbolSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.symbol_search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.symbol_search.get>>['error'], null>,
>(options: Parameters<typeof client.symbol_search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.symbol_search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSymbolSearchQueryKey>
  >({
    queryKey: getSymbolSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.symbol_search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSymbolSearch<
  TData = Extract<Awaited<ReturnType<typeof client.symbol_search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.symbol_search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.symbol_search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSymbolSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.symbol_search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSymbolSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSymbolSearch<
  TData = Extract<Awaited<ReturnType<typeof client.symbol_search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.symbol_search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.symbol_search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSymbolSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.symbol_search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSymbolSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getT3maQueryKey(options: Parameters<typeof client.t3ma.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['t3ma', '/t3ma', keyArgs] as const
}

export function getT3maQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.t3ma.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.t3ma.get>>['error'], null>,
>(options: Parameters<typeof client.t3ma.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.t3ma.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getT3maQueryKey>
  >({
    queryKey: getT3maQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.t3ma.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useT3ma<
  TData = Extract<Awaited<ReturnType<typeof client.t3ma.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.t3ma.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.t3ma.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getT3maQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.t3ma.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getT3maQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseT3ma<
  TData = Extract<Awaited<ReturnType<typeof client.t3ma.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.t3ma.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.t3ma.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getT3maQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.t3ma.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getT3maQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTaxInfoQueryKey(options?: Parameters<typeof client.tax_info.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tax_info', '/tax_info', keyArgs] as const
}

export function getTaxInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tax_info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tax_info.get>>['error'], null>,
>(options?: Parameters<typeof client.tax_info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tax_info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTaxInfoQueryKey>
  >({
    queryKey: getTaxInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tax_info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTaxInfo<
  TData = Extract<Awaited<ReturnType<typeof client.tax_info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tax_info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tax_info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaxInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tax_info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTaxInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTaxInfo<
  TData = Extract<Awaited<ReturnType<typeof client.tax_info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tax_info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tax_info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaxInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tax_info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTaxInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTechnicalIndicatorsQueryKey() {
  return ['technical_indicators', '/technical_indicators'] as const
}

export function getTechnicalIndicatorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.technical_indicators.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.technical_indicators.get>>['error'], null>,
>(options?: Parameters<typeof client.technical_indicators.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.technical_indicators.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTechnicalIndicatorsQueryKey>
  >({
    queryKey: getTechnicalIndicatorsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.technical_indicators.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTechnicalIndicators<
  TData = Extract<
    Awaited<ReturnType<typeof client.technical_indicators.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.technical_indicators.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.technical_indicators.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTechnicalIndicatorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.technical_indicators.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTechnicalIndicatorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTechnicalIndicators<
  TData = Extract<
    Awaited<ReturnType<typeof client.technical_indicators.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.technical_indicators.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.technical_indicators.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTechnicalIndicatorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.technical_indicators.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTechnicalIndicatorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTemaQueryKey(options: Parameters<typeof client.tema.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tema', '/tema', keyArgs] as const
}

export function getTemaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tema.get>>['error'], null>,
>(options: Parameters<typeof client.tema.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tema.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTemaQueryKey>
  >({
    queryKey: getTemaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tema.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTema<
  TData = Extract<Awaited<ReturnType<typeof client.tema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tema.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tema.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.tema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTemaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTema<
  TData = Extract<Awaited<ReturnType<typeof client.tema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tema.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tema.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.tema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTemaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTimeSeriesQueryKey(options: Parameters<typeof client.time_series.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['time_series', '/time_series', keyArgs] as const
}

export function getTimeSeriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.time_series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_series.get>>['error'], null>,
>(options: Parameters<typeof client.time_series.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.time_series.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTimeSeriesQueryKey>
  >({
    queryKey: getTimeSeriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.time_series.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTimeSeries<
  TData = Extract<Awaited<ReturnType<typeof client.time_series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_series.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.time_series.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTimeSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.time_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTimeSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTimeSeries<
  TData = Extract<Awaited<ReturnType<typeof client.time_series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_series.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.time_series.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTimeSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.time_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTimeSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTimeSeriesCrossQueryKey(
  options: Parameters<typeof client.time_series.cross.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['time_series', '/time_series/cross', keyArgs] as const
}

export function getTimeSeriesCrossQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.time_series.cross.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_series.cross.get>>['error'], null>,
>(options: Parameters<typeof client.time_series.cross.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.time_series.cross.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTimeSeriesCrossQueryKey>
  >({
    queryKey: getTimeSeriesCrossQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.time_series.cross.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTimeSeriesCross<
  TData = Extract<
    Awaited<ReturnType<typeof client.time_series.cross.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_series.cross.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.time_series.cross.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTimeSeriesCrossQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.time_series.cross.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTimeSeriesCrossQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTimeSeriesCross<
  TData = Extract<
    Awaited<ReturnType<typeof client.time_series.cross.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_series.cross.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.time_series.cross.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTimeSeriesCrossQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.time_series.cross.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTimeSeriesCrossQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTrangeQueryKey(options: Parameters<typeof client.trange.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['trange', '/trange', keyArgs] as const
}

export function getTrangeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.trange.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trange.get>>['error'], null>,
>(options: Parameters<typeof client.trange.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.trange.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTrangeQueryKey>
  >({
    queryKey: getTrangeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.trange.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTrange<
  TData = Extract<Awaited<ReturnType<typeof client.trange.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trange.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.trange.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTrangeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.trange.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTrangeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTrange<
  TData = Extract<Awaited<ReturnType<typeof client.trange.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trange.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.trange.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTrangeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.trange.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTrangeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTrimaQueryKey(options: Parameters<typeof client.trima.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['trima', '/trima', keyArgs] as const
}

export function getTrimaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.trima.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trima.get>>['error'], null>,
>(options: Parameters<typeof client.trima.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.trima.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTrimaQueryKey>
  >({
    queryKey: getTrimaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.trima.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTrima<
  TData = Extract<Awaited<ReturnType<typeof client.trima.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trima.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.trima.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTrimaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.trima.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTrimaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTrima<
  TData = Extract<Awaited<ReturnType<typeof client.trima.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trima.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.trima.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTrimaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.trima.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTrimaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTsfQueryKey(options: Parameters<typeof client.tsf.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tsf', '/tsf', keyArgs] as const
}

export function getTsfQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tsf.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tsf.get>>['error'], null>,
>(options: Parameters<typeof client.tsf.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tsf.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTsfQueryKey>
  >({
    queryKey: getTsfQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tsf.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTsf<
  TData = Extract<Awaited<ReturnType<typeof client.tsf.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tsf.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tsf.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTsfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.tsf.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTsfQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTsf<
  TData = Extract<Awaited<ReturnType<typeof client.tsf.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tsf.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tsf.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTsfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.tsf.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTsfQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTyppriceQueryKey(options: Parameters<typeof client.typprice.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['typprice', '/typprice', keyArgs] as const
}

export function getTyppriceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.typprice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.typprice.get>>['error'], null>,
>(options: Parameters<typeof client.typprice.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.typprice.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTyppriceQueryKey>
  >({
    queryKey: getTyppriceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.typprice.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTypprice<
  TData = Extract<Awaited<ReturnType<typeof client.typprice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.typprice.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.typprice.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTyppriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.typprice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTyppriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTypprice<
  TData = Extract<Awaited<ReturnType<typeof client.typprice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.typprice.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.typprice.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTyppriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.typprice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTyppriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUltoscQueryKey(options: Parameters<typeof client.ultosc.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ultosc', '/ultosc', keyArgs] as const
}

export function getUltoscQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ultosc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ultosc.get>>['error'], null>,
>(options: Parameters<typeof client.ultosc.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ultosc.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUltoscQueryKey>
  >({
    queryKey: getUltoscQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ultosc.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUltosc<
  TData = Extract<Awaited<ReturnType<typeof client.ultosc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ultosc.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ultosc.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUltoscQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ultosc.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUltoscQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUltosc<
  TData = Extract<Awaited<ReturnType<typeof client.ultosc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ultosc.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ultosc.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUltoscQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ultosc.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUltoscQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVarQueryKey(options: Parameters<typeof client.var.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['var', '/var', keyArgs] as const
}

export function getVarQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.var.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.var.get>>['error'], null>,
>(options: Parameters<typeof client.var.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.var.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVarQueryKey>
  >({
    queryKey: getVarQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.var.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVar<
  TData = Extract<Awaited<ReturnType<typeof client.var.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.var.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.var.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.var.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getVarQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVar<
  TData = Extract<Awaited<ReturnType<typeof client.var.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.var.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.var.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.var.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getVarQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVwapQueryKey(options: Parameters<typeof client.vwap.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vwap', '/vwap', keyArgs] as const
}

export function getVwapQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.vwap.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vwap.get>>['error'], null>,
>(options: Parameters<typeof client.vwap.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.vwap.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVwapQueryKey>
  >({
    queryKey: getVwapQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vwap.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVwap<
  TData = Extract<Awaited<ReturnType<typeof client.vwap.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vwap.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.vwap.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVwapQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.vwap.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getVwapQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVwap<
  TData = Extract<Awaited<ReturnType<typeof client.vwap.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vwap.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.vwap.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVwapQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.vwap.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getVwapQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWclpriceQueryKey(options: Parameters<typeof client.wclprice.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wclprice', '/wclprice', keyArgs] as const
}

export function getWclpriceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.wclprice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wclprice.get>>['error'], null>,
>(options: Parameters<typeof client.wclprice.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.wclprice.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWclpriceQueryKey>
  >({
    queryKey: getWclpriceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wclprice.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWclprice<
  TData = Extract<Awaited<ReturnType<typeof client.wclprice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wclprice.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.wclprice.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWclpriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wclprice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWclpriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWclprice<
  TData = Extract<Awaited<ReturnType<typeof client.wclprice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wclprice.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.wclprice.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWclpriceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wclprice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWclpriceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWillrQueryKey(options: Parameters<typeof client.willr.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['willr', '/willr', keyArgs] as const
}

export function getWillrQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.willr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.willr.get>>['error'], null>,
>(options: Parameters<typeof client.willr.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.willr.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWillrQueryKey>
  >({
    queryKey: getWillrQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.willr.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWillr<
  TData = Extract<Awaited<ReturnType<typeof client.willr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.willr.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.willr.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWillrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.willr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWillrQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWillr<
  TData = Extract<Awaited<ReturnType<typeof client.willr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.willr.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.willr.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWillrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.willr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWillrQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWmaQueryKey(options: Parameters<typeof client.wma.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wma', '/wma', keyArgs] as const
}

export function getWmaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.wma.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wma.get>>['error'], null>,
>(options: Parameters<typeof client.wma.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.wma.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWmaQueryKey>
  >({
    queryKey: getWmaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wma.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWma<
  TData = Extract<Awaited<ReturnType<typeof client.wma.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wma.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.wma.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWmaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wma.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWmaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWma<
  TData = Extract<Awaited<ReturnType<typeof client.wma.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wma.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.wma.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWmaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wma.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWmaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
