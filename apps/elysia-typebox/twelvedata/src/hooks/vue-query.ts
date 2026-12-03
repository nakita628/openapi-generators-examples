import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getAdQueryOptions(options: Parameters<typeof client.ad.get>[0]) {
  return {
    queryKey: getAdQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ad.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAd<
  TData = Extract<Awaited<ReturnType<typeof client.ad.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ad.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ad.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ad.get>>, { error: null }>['data'],
          ReturnType<typeof getAdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ad.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ad.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAddQueryKey(options: Parameters<typeof client.add.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['add', '/add', keyArgs] as const
}

export function getAddQueryOptions(options: Parameters<typeof client.add.get>[0]) {
  return {
    queryKey: getAddQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.add.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdd<
  TData = Extract<Awaited<ReturnType<typeof client.add.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.add.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.add.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.add.get>>, { error: null }>['data'],
          ReturnType<typeof getAddQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.add.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAddQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.add.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdoscQueryKey(options: Parameters<typeof client.adosc.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['adosc', '/adosc', keyArgs] as const
}

export function getAdoscQueryOptions(options: Parameters<typeof client.adosc.get>[0]) {
  return {
    queryKey: getAdoscQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.adosc.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdosc<
  TData = Extract<Awaited<ReturnType<typeof client.adosc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.adosc.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.adosc.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.adosc.get>>, { error: null }>['data'],
          ReturnType<typeof getAdoscQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.adosc.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdoscQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.adosc.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdxQueryKey(options: Parameters<typeof client.adx.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['adx', '/adx', keyArgs] as const
}

export function getAdxQueryOptions(options: Parameters<typeof client.adx.get>[0]) {
  return {
    queryKey: getAdxQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.adx.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdx<
  TData = Extract<Awaited<ReturnType<typeof client.adx.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.adx.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.adx.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.adx.get>>, { error: null }>['data'],
          ReturnType<typeof getAdxQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.adx.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdxQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.adx.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAdxrQueryKey(options: Parameters<typeof client.adxr.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['adxr', '/adxr', keyArgs] as const
}

export function getAdxrQueryOptions(options: Parameters<typeof client.adxr.get>[0]) {
  return {
    queryKey: getAdxrQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.adxr.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdxr<
  TData = Extract<Awaited<ReturnType<typeof client.adxr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.adxr.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.adxr.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.adxr.get>>, { error: null }>['data'],
          ReturnType<typeof getAdxrQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.adxr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdxrQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.adxr.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnalystRatingsLightQueryKey(
  options?: Parameters<typeof client.analyst_ratings.light.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analyst_ratings', '/analyst_ratings/light', keyArgs] as const
}

export function getAnalystRatingsLightQueryOptions(
  options?: Parameters<typeof client.analyst_ratings.light.get>[0],
) {
  return {
    queryKey: getAnalystRatingsLightQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analyst_ratings.light.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.analyst_ratings.light.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.analyst_ratings.light.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalystRatingsLightQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analyst_ratings.light.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnalystRatingsLightQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analyst_ratings.light.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnalystRatingsUsEquitiesQueryKey(
  options?: Parameters<typeof client.analyst_ratings.us_equities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analyst_ratings', '/analyst_ratings/us_equities', keyArgs] as const
}

export function getAnalystRatingsUsEquitiesQueryOptions(
  options?: Parameters<typeof client.analyst_ratings.us_equities.get>[0],
) {
  return {
    queryKey: getAnalystRatingsUsEquitiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analyst_ratings.us_equities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.analyst_ratings.us_equities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.analyst_ratings.us_equities.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalystRatingsUsEquitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analyst_ratings.us_equities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnalystRatingsUsEquitiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analyst_ratings.us_equities.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiUsageQueryKey(options?: Parameters<typeof client.api_usage.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api_usage', '/api_usage', keyArgs] as const
}

export function getApiUsageQueryOptions(options?: Parameters<typeof client.api_usage.get>[0]) {
  return {
    queryKey: getApiUsageQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api_usage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiUsage<
  TData = Extract<Awaited<ReturnType<typeof client.api_usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api_usage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api_usage.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api_usage.get>>, { error: null }>['data'],
          ReturnType<typeof getApiUsageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api_usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiUsageQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api_usage.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApoQueryKey(options: Parameters<typeof client.apo.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apo', '/apo', keyArgs] as const
}

export function getApoQueryOptions(options: Parameters<typeof client.apo.get>[0]) {
  return {
    queryKey: getApoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApo<
  TData = Extract<Awaited<ReturnType<typeof client.apo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.apo.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.apo.get>>, { error: null }>['data'],
          ReturnType<typeof getApoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.apo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apo.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAroonQueryKey(options: Parameters<typeof client.aroon.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aroon', '/aroon', keyArgs] as const
}

export function getAroonQueryOptions(options: Parameters<typeof client.aroon.get>[0]) {
  return {
    queryKey: getAroonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.aroon.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAroon<
  TData = Extract<Awaited<ReturnType<typeof client.aroon.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aroon.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.aroon.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.aroon.get>>, { error: null }>['data'],
          ReturnType<typeof getAroonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aroon.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAroonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.aroon.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAroonoscQueryKey(options: Parameters<typeof client.aroonosc.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aroonosc', '/aroonosc', keyArgs] as const
}

export function getAroonoscQueryOptions(options: Parameters<typeof client.aroonosc.get>[0]) {
  return {
    queryKey: getAroonoscQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.aroonosc.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAroonosc<
  TData = Extract<Awaited<ReturnType<typeof client.aroonosc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aroonosc.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.aroonosc.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.aroonosc.get>>, { error: null }>['data'],
          ReturnType<typeof getAroonoscQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aroonosc.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAroonoscQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.aroonosc.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAtrQueryKey(options: Parameters<typeof client.atr.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['atr', '/atr', keyArgs] as const
}

export function getAtrQueryOptions(options: Parameters<typeof client.atr.get>[0]) {
  return {
    queryKey: getAtrQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.atr.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAtr<
  TData = Extract<Awaited<ReturnType<typeof client.atr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.atr.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.atr.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.atr.get>>, { error: null }>['data'],
          ReturnType<typeof getAtrQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.atr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAtrQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.atr.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAvgQueryKey(options: Parameters<typeof client.avg.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['avg', '/avg', keyArgs] as const
}

export function getAvgQueryOptions(options: Parameters<typeof client.avg.get>[0]) {
  return {
    queryKey: getAvgQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.avg.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAvg<
  TData = Extract<Awaited<ReturnType<typeof client.avg.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.avg.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.avg.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.avg.get>>, { error: null }>['data'],
          ReturnType<typeof getAvgQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.avg.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAvgQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.avg.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAvgpriceQueryKey(options: Parameters<typeof client.avgprice.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['avgprice', '/avgprice', keyArgs] as const
}

export function getAvgpriceQueryOptions(options: Parameters<typeof client.avgprice.get>[0]) {
  return {
    queryKey: getAvgpriceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.avgprice.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAvgprice<
  TData = Extract<Awaited<ReturnType<typeof client.avgprice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.avgprice.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.avgprice.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.avgprice.get>>, { error: null }>['data'],
          ReturnType<typeof getAvgpriceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.avgprice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAvgpriceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.avgprice.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBalanceSheetQueryKey(options?: Parameters<typeof client.balance_sheet.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['balance_sheet', '/balance_sheet', keyArgs] as const
}

export function getBalanceSheetQueryOptions(
  options?: Parameters<typeof client.balance_sheet.get>[0],
) {
  return {
    queryKey: getBalanceSheetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.balance_sheet.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBalanceSheet<
  TData = Extract<Awaited<ReturnType<typeof client.balance_sheet.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.balance_sheet.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.balance_sheet.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.balance_sheet.get>>, { error: null }>['data'],
          ReturnType<typeof getBalanceSheetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.balance_sheet.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBalanceSheetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.balance_sheet.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBalanceSheetConsolidatedQueryKey(
  options?: Parameters<typeof client.balance_sheet.consolidated.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['balance_sheet', '/balance_sheet/consolidated', keyArgs] as const
}

export function getBalanceSheetConsolidatedQueryOptions(
  options?: Parameters<typeof client.balance_sheet.consolidated.get>[0],
) {
  return {
    queryKey: getBalanceSheetConsolidatedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.balance_sheet.consolidated.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.balance_sheet.consolidated.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.balance_sheet.consolidated.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBalanceSheetConsolidatedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.balance_sheet.consolidated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBalanceSheetConsolidatedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.balance_sheet.consolidated.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.batch.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.batch.post>[0]
            options?: Parameters<typeof client.batch.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getBbandsQueryOptions(options: Parameters<typeof client.bbands.get>[0]) {
  return {
    queryKey: getBbandsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bbands.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBbands<
  TData = Extract<Awaited<ReturnType<typeof client.bbands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bbands.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.bbands.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.bbands.get>>, { error: null }>['data'],
          ReturnType<typeof getBbandsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.bbands.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBbandsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bbands.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBetaQueryKey(options: Parameters<typeof client.beta.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['beta', '/beta', keyArgs] as const
}

export function getBetaQueryOptions(options: Parameters<typeof client.beta.get>[0]) {
  return {
    queryKey: getBetaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.beta.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBeta<
  TData = Extract<Awaited<ReturnType<typeof client.beta.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.beta.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.beta.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.beta.get>>, { error: null }>['data'],
          ReturnType<typeof getBetaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.beta.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBetaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.beta.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBondsQueryKey(options?: Parameters<typeof client.bonds.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bonds', '/bonds', keyArgs] as const
}

export function getBondsQueryOptions(options?: Parameters<typeof client.bonds.get>[0]) {
  return {
    queryKey: getBondsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bonds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBonds<
  TData = Extract<Awaited<ReturnType<typeof client.bonds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bonds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.bonds.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.bonds.get>>, { error: null }>['data'],
          ReturnType<typeof getBondsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bonds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBondsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bonds.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBopQueryKey(options: Parameters<typeof client.bop.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bop', '/bop', keyArgs] as const
}

export function getBopQueryOptions(options: Parameters<typeof client.bop.get>[0]) {
  return {
    queryKey: getBopQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bop.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBop<
  TData = Extract<Awaited<ReturnType<typeof client.bop.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bop.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.bop.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.bop.get>>, { error: null }>['data'],
          ReturnType<typeof getBopQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.bop.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBopQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bop.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCashFlowQueryKey(options?: Parameters<typeof client.cash_flow.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cash_flow', '/cash_flow', keyArgs] as const
}

export function getCashFlowQueryOptions(options?: Parameters<typeof client.cash_flow.get>[0]) {
  return {
    queryKey: getCashFlowQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cash_flow.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCashFlow<
  TData = Extract<Awaited<ReturnType<typeof client.cash_flow.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cash_flow.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.cash_flow.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.cash_flow.get>>, { error: null }>['data'],
          ReturnType<typeof getCashFlowQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cash_flow.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCashFlowQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cash_flow.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCashFlowConsolidatedQueryKey(
  options?: Parameters<typeof client.cash_flow.consolidated.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cash_flow', '/cash_flow/consolidated', keyArgs] as const
}

export function getCashFlowConsolidatedQueryOptions(
  options?: Parameters<typeof client.cash_flow.consolidated.get>[0],
) {
  return {
    queryKey: getCashFlowConsolidatedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cash_flow.consolidated.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.cash_flow.consolidated.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.cash_flow.consolidated.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCashFlowConsolidatedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cash_flow.consolidated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCashFlowConsolidatedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cash_flow.consolidated.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCciQueryKey(options: Parameters<typeof client.cci.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cci', '/cci', keyArgs] as const
}

export function getCciQueryOptions(options: Parameters<typeof client.cci.get>[0]) {
  return {
    queryKey: getCciQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cci.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCci<
  TData = Extract<Awaited<ReturnType<typeof client.cci.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cci.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.cci.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.cci.get>>, { error: null }>['data'],
          ReturnType<typeof getCciQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.cci.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCciQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cci.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCeilQueryKey(options: Parameters<typeof client.ceil.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ceil', '/ceil', keyArgs] as const
}

export function getCeilQueryOptions(options: Parameters<typeof client.ceil.get>[0]) {
  return {
    queryKey: getCeilQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ceil.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCeil<
  TData = Extract<Awaited<ReturnType<typeof client.ceil.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ceil.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ceil.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ceil.get>>, { error: null }>['data'],
          ReturnType<typeof getCeilQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ceil.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCeilQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ceil.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCmoQueryKey(options: Parameters<typeof client.cmo.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cmo', '/cmo', keyArgs] as const
}

export function getCmoQueryOptions(options: Parameters<typeof client.cmo.get>[0]) {
  return {
    queryKey: getCmoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cmo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCmo<
  TData = Extract<Awaited<ReturnType<typeof client.cmo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cmo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.cmo.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.cmo.get>>, { error: null }>['data'],
          ReturnType<typeof getCmoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.cmo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCmoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cmo.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommoditiesQueryKey(options?: Parameters<typeof client.commodities.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['commodities', '/commodities', keyArgs] as const
}

export function getCommoditiesQueryOptions(options?: Parameters<typeof client.commodities.get>[0]) {
  return {
    queryKey: getCommoditiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.commodities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCommodities<
  TData = Extract<Awaited<ReturnType<typeof client.commodities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.commodities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.commodities.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.commodities.get>>, { error: null }>['data'],
          ReturnType<typeof getCommoditiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.commodities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCommoditiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.commodities.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCoppockQueryKey(options: Parameters<typeof client.coppock.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['coppock', '/coppock', keyArgs] as const
}

export function getCoppockQueryOptions(options: Parameters<typeof client.coppock.get>[0]) {
  return {
    queryKey: getCoppockQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.coppock.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCoppock<
  TData = Extract<Awaited<ReturnType<typeof client.coppock.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.coppock.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.coppock.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.coppock.get>>, { error: null }>['data'],
          ReturnType<typeof getCoppockQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.coppock.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCoppockQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.coppock.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCorrelQueryKey(options: Parameters<typeof client.correl.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['correl', '/correl', keyArgs] as const
}

export function getCorrelQueryOptions(options: Parameters<typeof client.correl.get>[0]) {
  return {
    queryKey: getCorrelQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.correl.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCorrel<
  TData = Extract<Awaited<ReturnType<typeof client.correl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.correl.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.correl.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.correl.get>>, { error: null }>['data'],
          ReturnType<typeof getCorrelQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.correl.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCorrelQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.correl.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCountriesQueryKey() {
  return ['countries', '/countries'] as const
}

export function getCountriesQueryOptions(options?: Parameters<typeof client.countries.get>[0]) {
  return {
    queryKey: getCountriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCountries<
  TData = Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
          ReturnType<typeof getCountriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCountriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.countries.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCrossListingsQueryKey(options: Parameters<typeof client.cross_listings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cross_listings', '/cross_listings', keyArgs] as const
}

export function getCrossListingsQueryOptions(
  options: Parameters<typeof client.cross_listings.get>[0],
) {
  return {
    queryKey: getCrossListingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cross_listings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrossListings<
  TData = Extract<Awaited<ReturnType<typeof client.cross_listings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cross_listings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.cross_listings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.cross_listings.get>>, { error: null }>['data'],
          ReturnType<typeof getCrossListingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.cross_listings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCrossListingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cross_listings.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCrsiQueryKey(options: Parameters<typeof client.crsi.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crsi', '/crsi', keyArgs] as const
}

export function getCrsiQueryOptions(options: Parameters<typeof client.crsi.get>[0]) {
  return {
    queryKey: getCrsiQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crsi.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrsi<
  TData = Extract<Awaited<ReturnType<typeof client.crsi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crsi.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.crsi.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.crsi.get>>, { error: null }>['data'],
          ReturnType<typeof getCrsiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crsi.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCrsiQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crsi.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCryptocurrenciesQueryKey(
  options?: Parameters<typeof client.cryptocurrencies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cryptocurrencies', '/cryptocurrencies', keyArgs] as const
}

export function getCryptocurrenciesQueryOptions(
  options?: Parameters<typeof client.cryptocurrencies.get>[0],
) {
  return {
    queryKey: getCryptocurrenciesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cryptocurrencies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCryptocurrencies<
  TData = Extract<Awaited<ReturnType<typeof client.cryptocurrencies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cryptocurrencies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.cryptocurrencies.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.cryptocurrencies.get>>, { error: null }>['data'],
          ReturnType<typeof getCryptocurrenciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cryptocurrencies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCryptocurrenciesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cryptocurrencies.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCryptocurrencyExchangesQueryKey(
  options?: Parameters<typeof client.cryptocurrency_exchanges.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cryptocurrency_exchanges', '/cryptocurrency_exchanges', keyArgs] as const
}

export function getCryptocurrencyExchangesQueryOptions(
  options?: Parameters<typeof client.cryptocurrency_exchanges.get>[0],
) {
  return {
    queryKey: getCryptocurrencyExchangesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cryptocurrency_exchanges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.cryptocurrency_exchanges.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.cryptocurrency_exchanges.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCryptocurrencyExchangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cryptocurrency_exchanges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCryptocurrencyExchangesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cryptocurrency_exchanges.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCurrencyConversionQueryKey(
  options: Parameters<typeof client.currency_conversion.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['currency_conversion', '/currency_conversion', keyArgs] as const
}

export function getCurrencyConversionQueryOptions(
  options: Parameters<typeof client.currency_conversion.get>[0],
) {
  return {
    queryKey: getCurrencyConversionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.currency_conversion.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.currency_conversion.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.currency_conversion.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCurrencyConversionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.currency_conversion.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCurrencyConversionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.currency_conversion.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDemaQueryKey(options: Parameters<typeof client.dema.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dema', '/dema', keyArgs] as const
}

export function getDemaQueryOptions(options: Parameters<typeof client.dema.get>[0]) {
  return {
    queryKey: getDemaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dema.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDema<
  TData = Extract<Awaited<ReturnType<typeof client.dema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dema.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dema.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dema.get>>, { error: null }>['data'],
          ReturnType<typeof getDemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.dema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDemaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dema.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDirectHoldersQueryKey(
  options?: Parameters<typeof client.direct_holders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['direct_holders', '/direct_holders', keyArgs] as const
}

export function getDirectHoldersQueryOptions(
  options?: Parameters<typeof client.direct_holders.get>[0],
) {
  return {
    queryKey: getDirectHoldersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.direct_holders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDirectHolders<
  TData = Extract<Awaited<ReturnType<typeof client.direct_holders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.direct_holders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.direct_holders.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.direct_holders.get>>, { error: null }>['data'],
          ReturnType<typeof getDirectHoldersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.direct_holders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDirectHoldersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.direct_holders.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDivQueryKey(options: Parameters<typeof client.div.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['div', '/div', keyArgs] as const
}

export function getDivQueryOptions(options: Parameters<typeof client.div.get>[0]) {
  return {
    queryKey: getDivQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.div.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDiv<
  TData = Extract<Awaited<ReturnType<typeof client.div.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.div.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.div.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.div.get>>, { error: null }>['data'],
          ReturnType<typeof getDivQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.div.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDivQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.div.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDividendsQueryKey(options?: Parameters<typeof client.dividends.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dividends', '/dividends', keyArgs] as const
}

export function getDividendsQueryOptions(options?: Parameters<typeof client.dividends.get>[0]) {
  return {
    queryKey: getDividendsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dividends.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDividends<
  TData = Extract<Awaited<ReturnType<typeof client.dividends.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dividends.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dividends.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dividends.get>>, { error: null }>['data'],
          ReturnType<typeof getDividendsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dividends.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDividendsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dividends.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDividendsCalendarQueryKey(
  options?: Parameters<typeof client.dividends_calendar.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dividends_calendar', '/dividends_calendar', keyArgs] as const
}

export function getDividendsCalendarQueryOptions(
  options?: Parameters<typeof client.dividends_calendar.get>[0],
) {
  return {
    queryKey: getDividendsCalendarQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dividends_calendar.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.dividends_calendar.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.dividends_calendar.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDividendsCalendarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dividends_calendar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDividendsCalendarQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dividends_calendar.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDpoQueryKey(options: Parameters<typeof client.dpo.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dpo', '/dpo', keyArgs] as const
}

export function getDpoQueryOptions(options: Parameters<typeof client.dpo.get>[0]) {
  return {
    queryKey: getDpoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dpo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDpo<
  TData = Extract<Awaited<ReturnType<typeof client.dpo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dpo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dpo.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dpo.get>>, { error: null }>['data'],
          ReturnType<typeof getDpoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.dpo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDpoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dpo.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDxQueryKey(options: Parameters<typeof client.dx.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dx', '/dx', keyArgs] as const
}

export function getDxQueryOptions(options: Parameters<typeof client.dx.get>[0]) {
  return {
    queryKey: getDxQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dx.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDx<
  TData = Extract<Awaited<ReturnType<typeof client.dx.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dx.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dx.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dx.get>>, { error: null }>['data'],
          ReturnType<typeof getDxQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.dx.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDxQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dx.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEarliestTimestampQueryKey(
  options: Parameters<typeof client.earliest_timestamp.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['earliest_timestamp', '/earliest_timestamp', keyArgs] as const
}

export function getEarliestTimestampQueryOptions(
  options: Parameters<typeof client.earliest_timestamp.get>[0],
) {
  return {
    queryKey: getEarliestTimestampQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.earliest_timestamp.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.earliest_timestamp.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.earliest_timestamp.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEarliestTimestampQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.earliest_timestamp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEarliestTimestampQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.earliest_timestamp.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEarningsQueryKey(options?: Parameters<typeof client.earnings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['earnings', '/earnings', keyArgs] as const
}

export function getEarningsQueryOptions(options?: Parameters<typeof client.earnings.get>[0]) {
  return {
    queryKey: getEarningsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.earnings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEarnings<
  TData = Extract<Awaited<ReturnType<typeof client.earnings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.earnings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.earnings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.earnings.get>>, { error: null }>['data'],
          ReturnType<typeof getEarningsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.earnings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEarningsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.earnings.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEarningsCalendarQueryKey(
  options?: Parameters<typeof client.earnings_calendar.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['earnings_calendar', '/earnings_calendar', keyArgs] as const
}

export function getEarningsCalendarQueryOptions(
  options?: Parameters<typeof client.earnings_calendar.get>[0],
) {
  return {
    queryKey: getEarningsCalendarQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.earnings_calendar.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.earnings_calendar.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.earnings_calendar.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEarningsCalendarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.earnings_calendar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEarningsCalendarQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.earnings_calendar.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEarningsEstimateQueryKey(
  options?: Parameters<typeof client.earnings_estimate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['earnings_estimate', '/earnings_estimate', keyArgs] as const
}

export function getEarningsEstimateQueryOptions(
  options?: Parameters<typeof client.earnings_estimate.get>[0],
) {
  return {
    queryKey: getEarningsEstimateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.earnings_estimate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.earnings_estimate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.earnings_estimate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEarningsEstimateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.earnings_estimate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEarningsEstimateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.earnings_estimate.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEdgarFilingsArchiveQueryKey(
  options?: Parameters<typeof client.edgar_filings.archive.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['edgar_filings', '/edgar_filings/archive', keyArgs] as const
}

export function getEdgarFilingsArchiveQueryOptions(
  options?: Parameters<typeof client.edgar_filings.archive.get>[0],
) {
  return {
    queryKey: getEdgarFilingsArchiveQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.edgar_filings.archive.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.edgar_filings.archive.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.edgar_filings.archive.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEdgarFilingsArchiveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.edgar_filings.archive.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEdgarFilingsArchiveQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.edgar_filings.archive.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEmaQueryKey(options: Parameters<typeof client.ema.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ema', '/ema', keyArgs] as const
}

export function getEmaQueryOptions(options: Parameters<typeof client.ema.get>[0]) {
  return {
    queryKey: getEmaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ema.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEma<
  TData = Extract<Awaited<ReturnType<typeof client.ema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ema.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ema.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ema.get>>, { error: null }>['data'],
          ReturnType<typeof getEmaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEmaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ema.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEodQueryKey(options?: Parameters<typeof client.eod.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eod', '/eod', keyArgs] as const
}

export function getEodQueryOptions(options?: Parameters<typeof client.eod.get>[0]) {
  return {
    queryKey: getEodQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eod.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEod<
  TData = Extract<Awaited<ReturnType<typeof client.eod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eod.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.eod.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.eod.get>>, { error: null }>['data'],
          ReturnType<typeof getEodQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eod.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEodQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eod.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEpsRevisionsQueryKey(options?: Parameters<typeof client.eps_revisions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eps_revisions', '/eps_revisions', keyArgs] as const
}

export function getEpsRevisionsQueryOptions(
  options?: Parameters<typeof client.eps_revisions.get>[0],
) {
  return {
    queryKey: getEpsRevisionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eps_revisions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEpsRevisions<
  TData = Extract<Awaited<ReturnType<typeof client.eps_revisions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eps_revisions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.eps_revisions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.eps_revisions.get>>, { error: null }>['data'],
          ReturnType<typeof getEpsRevisionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eps_revisions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEpsRevisionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eps_revisions.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEpsTrendQueryKey(options?: Parameters<typeof client.eps_trend.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eps_trend', '/eps_trend', keyArgs] as const
}

export function getEpsTrendQueryOptions(options?: Parameters<typeof client.eps_trend.get>[0]) {
  return {
    queryKey: getEpsTrendQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eps_trend.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEpsTrend<
  TData = Extract<Awaited<ReturnType<typeof client.eps_trend.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eps_trend.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.eps_trend.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.eps_trend.get>>, { error: null }>['data'],
          ReturnType<typeof getEpsTrendQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eps_trend.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEpsTrendQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eps_trend.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEtfsQueryKey(options?: Parameters<typeof client.etfs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['etfs', '/etfs', keyArgs] as const
}

export function getEtfsQueryOptions(options?: Parameters<typeof client.etfs.get>[0]) {
  return {
    queryKey: getEtfsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.etfs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEtfs<
  TData = Extract<Awaited<ReturnType<typeof client.etfs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.etfs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.etfs.get>>, { error: null }>['data'],
          ReturnType<typeof getEtfsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.etfs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEtfsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.etfs.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEtfsFamilyQueryKey(options?: Parameters<typeof client.etfs.family.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['etfs', '/etfs/family', keyArgs] as const
}

export function getEtfsFamilyQueryOptions(options?: Parameters<typeof client.etfs.family.get>[0]) {
  return {
    queryKey: getEtfsFamilyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.etfs.family.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEtfsFamily<
  TData = Extract<Awaited<ReturnType<typeof client.etfs.family.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.family.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.etfs.family.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.etfs.family.get>>, { error: null }>['data'],
          ReturnType<typeof getEtfsFamilyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.etfs.family.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEtfsFamilyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.etfs.family.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEtfsListQueryKey(options?: Parameters<typeof client.etfs.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['etfs', '/etfs/list', keyArgs] as const
}

export function getEtfsListQueryOptions(options?: Parameters<typeof client.etfs.list.get>[0]) {
  return {
    queryKey: getEtfsListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.etfs.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEtfsList<
  TData = Extract<Awaited<ReturnType<typeof client.etfs.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.etfs.list.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.etfs.list.get>>, { error: null }>['data'],
          ReturnType<typeof getEtfsListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.etfs.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEtfsListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.etfs.list.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEtfsTypeQueryKey(options?: Parameters<typeof client.etfs.type.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['etfs', '/etfs/type', keyArgs] as const
}

export function getEtfsTypeQueryOptions(options?: Parameters<typeof client.etfs.type.get>[0]) {
  return {
    queryKey: getEtfsTypeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.etfs.type.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEtfsType<
  TData = Extract<Awaited<ReturnType<typeof client.etfs.type.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.type.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.etfs.type.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.etfs.type.get>>, { error: null }>['data'],
          ReturnType<typeof getEtfsTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.etfs.type.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEtfsTypeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.etfs.type.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEtfsWorldQueryKey(options?: Parameters<typeof client.etfs.world.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['etfs', '/etfs/world', keyArgs] as const
}

export function getEtfsWorldQueryOptions(options?: Parameters<typeof client.etfs.world.get>[0]) {
  return {
    queryKey: getEtfsWorldQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.etfs.world.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEtfsWorld<
  TData = Extract<Awaited<ReturnType<typeof client.etfs.world.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.world.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.etfs.world.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.etfs.world.get>>, { error: null }>['data'],
          ReturnType<typeof getEtfsWorldQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.etfs.world.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEtfsWorldQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.etfs.world.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEtfsWorldCompositionQueryKey(
  options?: Parameters<typeof client.etfs.world.composition.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['etfs', '/etfs/world/composition', keyArgs] as const
}

export function getEtfsWorldCompositionQueryOptions(
  options?: Parameters<typeof client.etfs.world.composition.get>[0],
) {
  return {
    queryKey: getEtfsWorldCompositionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.etfs.world.composition.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.etfs.world.composition.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.etfs.world.composition.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEtfsWorldCompositionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.etfs.world.composition.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEtfsWorldCompositionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.etfs.world.composition.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEtfsWorldPerformanceQueryKey(
  options?: Parameters<typeof client.etfs.world.performance.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['etfs', '/etfs/world/performance', keyArgs] as const
}

export function getEtfsWorldPerformanceQueryOptions(
  options?: Parameters<typeof client.etfs.world.performance.get>[0],
) {
  return {
    queryKey: getEtfsWorldPerformanceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.etfs.world.performance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.etfs.world.performance.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.etfs.world.performance.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEtfsWorldPerformanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.etfs.world.performance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEtfsWorldPerformanceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.etfs.world.performance.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEtfsWorldRiskQueryKey(
  options?: Parameters<typeof client.etfs.world.risk.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['etfs', '/etfs/world/risk', keyArgs] as const
}

export function getEtfsWorldRiskQueryOptions(
  options?: Parameters<typeof client.etfs.world.risk.get>[0],
) {
  return {
    queryKey: getEtfsWorldRiskQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.etfs.world.risk.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEtfsWorldRisk<
  TData = Extract<Awaited<ReturnType<typeof client.etfs.world.risk.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.etfs.world.risk.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.etfs.world.risk.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.etfs.world.risk.get>>, { error: null }>['data'],
          ReturnType<typeof getEtfsWorldRiskQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.etfs.world.risk.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEtfsWorldRiskQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.etfs.world.risk.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEtfsWorldSummaryQueryKey(
  options?: Parameters<typeof client.etfs.world.summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['etfs', '/etfs/world/summary', keyArgs] as const
}

export function getEtfsWorldSummaryQueryOptions(
  options?: Parameters<typeof client.etfs.world.summary.get>[0],
) {
  return {
    queryKey: getEtfsWorldSummaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.etfs.world.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.etfs.world.summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.etfs.world.summary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEtfsWorldSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.etfs.world.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEtfsWorldSummaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.etfs.world.summary.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getExchangeRateQueryKey(options: Parameters<typeof client.exchange_rate.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['exchange_rate', '/exchange_rate', keyArgs] as const
}

export function getExchangeRateQueryOptions(
  options: Parameters<typeof client.exchange_rate.get>[0],
) {
  return {
    queryKey: getExchangeRateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.exchange_rate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useExchangeRate<
  TData = Extract<Awaited<ReturnType<typeof client.exchange_rate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.exchange_rate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.exchange_rate.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.exchange_rate.get>>, { error: null }>['data'],
          ReturnType<typeof getExchangeRateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.exchange_rate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getExchangeRateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.exchange_rate.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getExchangeScheduleQueryKey(
  options?: Parameters<typeof client.exchange_schedule.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['exchange_schedule', '/exchange_schedule', keyArgs] as const
}

export function getExchangeScheduleQueryOptions(
  options?: Parameters<typeof client.exchange_schedule.get>[0],
) {
  return {
    queryKey: getExchangeScheduleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.exchange_schedule.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.exchange_schedule.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.exchange_schedule.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExchangeScheduleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.exchange_schedule.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getExchangeScheduleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.exchange_schedule.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getExchangesQueryKey(options?: Parameters<typeof client.exchanges.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['exchanges', '/exchanges', keyArgs] as const
}

export function getExchangesQueryOptions(options?: Parameters<typeof client.exchanges.get>[0]) {
  return {
    queryKey: getExchangesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.exchanges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useExchanges<
  TData = Extract<Awaited<ReturnType<typeof client.exchanges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.exchanges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.exchanges.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.exchanges.get>>, { error: null }>['data'],
          ReturnType<typeof getExchangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.exchanges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getExchangesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.exchanges.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getExpQueryKey(options: Parameters<typeof client.exp.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['exp', '/exp', keyArgs] as const
}

export function getExpQueryOptions(options: Parameters<typeof client.exp.get>[0]) {
  return {
    queryKey: getExpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.exp.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useExp<
  TData = Extract<Awaited<ReturnType<typeof client.exp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.exp.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.exp.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.exp.get>>, { error: null }>['data'],
          ReturnType<typeof getExpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.exp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getExpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.exp.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFloorQueryKey(options: Parameters<typeof client.floor.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['floor', '/floor', keyArgs] as const
}

export function getFloorQueryOptions(options: Parameters<typeof client.floor.get>[0]) {
  return {
    queryKey: getFloorQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.floor.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFloor<
  TData = Extract<Awaited<ReturnType<typeof client.floor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.floor.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.floor.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.floor.get>>, { error: null }>['data'],
          ReturnType<typeof getFloorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.floor.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFloorQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.floor.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getForexPairsQueryKey(options?: Parameters<typeof client.forex_pairs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['forex_pairs', '/forex_pairs', keyArgs] as const
}

export function getForexPairsQueryOptions(options?: Parameters<typeof client.forex_pairs.get>[0]) {
  return {
    queryKey: getForexPairsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.forex_pairs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useForexPairs<
  TData = Extract<Awaited<ReturnType<typeof client.forex_pairs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.forex_pairs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.forex_pairs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.forex_pairs.get>>, { error: null }>['data'],
          ReturnType<typeof getForexPairsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.forex_pairs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getForexPairsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.forex_pairs.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFundHoldersQueryKey(options?: Parameters<typeof client.fund_holders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fund_holders', '/fund_holders', keyArgs] as const
}

export function getFundHoldersQueryOptions(
  options?: Parameters<typeof client.fund_holders.get>[0],
) {
  return {
    queryKey: getFundHoldersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.fund_holders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFundHolders<
  TData = Extract<Awaited<ReturnType<typeof client.fund_holders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fund_holders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.fund_holders.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.fund_holders.get>>, { error: null }>['data'],
          ReturnType<typeof getFundHoldersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fund_holders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFundHoldersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.fund_holders.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFundsQueryKey(options?: Parameters<typeof client.funds.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['funds', '/funds', keyArgs] as const
}

export function getFundsQueryOptions(options?: Parameters<typeof client.funds.get>[0]) {
  return {
    queryKey: getFundsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.funds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFunds<
  TData = Extract<Awaited<ReturnType<typeof client.funds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.funds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.funds.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.funds.get>>, { error: null }>['data'],
          ReturnType<typeof getFundsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.funds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFundsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.funds.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGrowthEstimatesQueryKey(
  options?: Parameters<typeof client.growth_estimates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['growth_estimates', '/growth_estimates', keyArgs] as const
}

export function getGrowthEstimatesQueryOptions(
  options?: Parameters<typeof client.growth_estimates.get>[0],
) {
  return {
    queryKey: getGrowthEstimatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.growth_estimates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGrowthEstimates<
  TData = Extract<Awaited<ReturnType<typeof client.growth_estimates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.growth_estimates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.growth_estimates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.growth_estimates.get>>, { error: null }>['data'],
          ReturnType<typeof getGrowthEstimatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.growth_estimates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGrowthEstimatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.growth_estimates.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHeikinashicandlesQueryKey(
  options: Parameters<typeof client.heikinashicandles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['heikinashicandles', '/heikinashicandles', keyArgs] as const
}

export function getHeikinashicandlesQueryOptions(
  options: Parameters<typeof client.heikinashicandles.get>[0],
) {
  return {
    queryKey: getHeikinashicandlesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.heikinashicandles.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.heikinashicandles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.heikinashicandles.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeikinashicandlesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.heikinashicandles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHeikinashicandlesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.heikinashicandles.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHlc3QueryKey(options: Parameters<typeof client.hlc3.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hlc3', '/hlc3', keyArgs] as const
}

export function getHlc3QueryOptions(options: Parameters<typeof client.hlc3.get>[0]) {
  return {
    queryKey: getHlc3QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hlc3.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHlc3<
  TData = Extract<Awaited<ReturnType<typeof client.hlc3.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hlc3.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.hlc3.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.hlc3.get>>, { error: null }>['data'],
          ReturnType<typeof getHlc3QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hlc3.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHlc3QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hlc3.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHtDcperiodQueryKey(options: Parameters<typeof client.ht_dcperiod.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ht_dcperiod', '/ht_dcperiod', keyArgs] as const
}

export function getHtDcperiodQueryOptions(options: Parameters<typeof client.ht_dcperiod.get>[0]) {
  return {
    queryKey: getHtDcperiodQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ht_dcperiod.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHtDcperiod<
  TData = Extract<Awaited<ReturnType<typeof client.ht_dcperiod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ht_dcperiod.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ht_dcperiod.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ht_dcperiod.get>>, { error: null }>['data'],
          ReturnType<typeof getHtDcperiodQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ht_dcperiod.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHtDcperiodQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ht_dcperiod.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHtDcphaseQueryKey(options: Parameters<typeof client.ht_dcphase.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ht_dcphase', '/ht_dcphase', keyArgs] as const
}

export function getHtDcphaseQueryOptions(options: Parameters<typeof client.ht_dcphase.get>[0]) {
  return {
    queryKey: getHtDcphaseQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ht_dcphase.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHtDcphase<
  TData = Extract<Awaited<ReturnType<typeof client.ht_dcphase.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ht_dcphase.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ht_dcphase.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ht_dcphase.get>>, { error: null }>['data'],
          ReturnType<typeof getHtDcphaseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ht_dcphase.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHtDcphaseQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ht_dcphase.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHtPhasorQueryKey(options: Parameters<typeof client.ht_phasor.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ht_phasor', '/ht_phasor', keyArgs] as const
}

export function getHtPhasorQueryOptions(options: Parameters<typeof client.ht_phasor.get>[0]) {
  return {
    queryKey: getHtPhasorQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ht_phasor.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHtPhasor<
  TData = Extract<Awaited<ReturnType<typeof client.ht_phasor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ht_phasor.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ht_phasor.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ht_phasor.get>>, { error: null }>['data'],
          ReturnType<typeof getHtPhasorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ht_phasor.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHtPhasorQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ht_phasor.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHtSineQueryKey(options: Parameters<typeof client.ht_sine.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ht_sine', '/ht_sine', keyArgs] as const
}

export function getHtSineQueryOptions(options: Parameters<typeof client.ht_sine.get>[0]) {
  return {
    queryKey: getHtSineQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ht_sine.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHtSine<
  TData = Extract<Awaited<ReturnType<typeof client.ht_sine.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ht_sine.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ht_sine.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ht_sine.get>>, { error: null }>['data'],
          ReturnType<typeof getHtSineQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ht_sine.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHtSineQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ht_sine.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHtTrendlineQueryKey(options: Parameters<typeof client.ht_trendline.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ht_trendline', '/ht_trendline', keyArgs] as const
}

export function getHtTrendlineQueryOptions(options: Parameters<typeof client.ht_trendline.get>[0]) {
  return {
    queryKey: getHtTrendlineQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ht_trendline.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHtTrendline<
  TData = Extract<Awaited<ReturnType<typeof client.ht_trendline.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ht_trendline.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ht_trendline.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ht_trendline.get>>, { error: null }>['data'],
          ReturnType<typeof getHtTrendlineQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ht_trendline.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHtTrendlineQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ht_trendline.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHtTrendmodeQueryKey(options: Parameters<typeof client.ht_trendmode.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ht_trendmode', '/ht_trendmode', keyArgs] as const
}

export function getHtTrendmodeQueryOptions(options: Parameters<typeof client.ht_trendmode.get>[0]) {
  return {
    queryKey: getHtTrendmodeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ht_trendmode.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHtTrendmode<
  TData = Extract<Awaited<ReturnType<typeof client.ht_trendmode.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ht_trendmode.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ht_trendmode.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ht_trendmode.get>>, { error: null }>['data'],
          ReturnType<typeof getHtTrendmodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ht_trendmode.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHtTrendmodeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ht_trendmode.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIchimokuQueryKey(options: Parameters<typeof client.ichimoku.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ichimoku', '/ichimoku', keyArgs] as const
}

export function getIchimokuQueryOptions(options: Parameters<typeof client.ichimoku.get>[0]) {
  return {
    queryKey: getIchimokuQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ichimoku.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIchimoku<
  TData = Extract<Awaited<ReturnType<typeof client.ichimoku.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ichimoku.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ichimoku.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ichimoku.get>>, { error: null }>['data'],
          ReturnType<typeof getIchimokuQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ichimoku.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIchimokuQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ichimoku.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIncomeStatementQueryKey(
  options?: Parameters<typeof client.income_statement.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['income_statement', '/income_statement', keyArgs] as const
}

export function getIncomeStatementQueryOptions(
  options?: Parameters<typeof client.income_statement.get>[0],
) {
  return {
    queryKey: getIncomeStatementQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.income_statement.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIncomeStatement<
  TData = Extract<Awaited<ReturnType<typeof client.income_statement.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.income_statement.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.income_statement.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.income_statement.get>>, { error: null }>['data'],
          ReturnType<typeof getIncomeStatementQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.income_statement.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIncomeStatementQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.income_statement.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIncomeStatementConsolidatedQueryKey(
  options?: Parameters<typeof client.income_statement.consolidated.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['income_statement', '/income_statement/consolidated', keyArgs] as const
}

export function getIncomeStatementConsolidatedQueryOptions(
  options?: Parameters<typeof client.income_statement.consolidated.get>[0],
) {
  return {
    queryKey: getIncomeStatementConsolidatedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.income_statement.consolidated.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.income_statement.consolidated.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.income_statement.consolidated.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIncomeStatementConsolidatedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getIncomeStatementConsolidatedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.income_statement.consolidated.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getInsiderTransactionsQueryOptions(
  options?: Parameters<typeof client.insider_transactions.get>[0],
) {
  return {
    queryKey: getInsiderTransactionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.insider_transactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.insider_transactions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.insider_transactions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInsiderTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.insider_transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInsiderTransactionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.insider_transactions.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstitutionalHoldersQueryKey(
  options?: Parameters<typeof client.institutional_holders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['institutional_holders', '/institutional_holders', keyArgs] as const
}

export function getInstitutionalHoldersQueryOptions(
  options?: Parameters<typeof client.institutional_holders.get>[0],
) {
  return {
    queryKey: getInstitutionalHoldersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.institutional_holders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.institutional_holders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.institutional_holders.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstitutionalHoldersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.institutional_holders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInstitutionalHoldersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.institutional_holders.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstrumentTypeQueryKey() {
  return ['instrument_type', '/instrument_type'] as const
}

export function getInstrumentTypeQueryOptions(
  options?: Parameters<typeof client.instrument_type.get>[0],
) {
  return {
    queryKey: getInstrumentTypeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.instrument_type.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInstrumentType<
  TData = Extract<Awaited<ReturnType<typeof client.instrument_type.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.instrument_type.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.instrument_type.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.instrument_type.get>>, { error: null }>['data'],
          ReturnType<typeof getInstrumentTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.instrument_type.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInstrumentTypeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.instrument_type.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIntervalsQueryKey() {
  return ['intervals', '/intervals'] as const
}

export function getIntervalsQueryOptions(options?: Parameters<typeof client.intervals.get>[0]) {
  return {
    queryKey: getIntervalsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.intervals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIntervals<
  TData = Extract<Awaited<ReturnType<typeof client.intervals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.intervals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.intervals.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.intervals.get>>, { error: null }>['data'],
          ReturnType<typeof getIntervalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.intervals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIntervalsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.intervals.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIpoCalendarQueryKey(options?: Parameters<typeof client.ipo_calendar.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ipo_calendar', '/ipo_calendar', keyArgs] as const
}

export function getIpoCalendarQueryOptions(
  options?: Parameters<typeof client.ipo_calendar.get>[0],
) {
  return {
    queryKey: getIpoCalendarQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ipo_calendar.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIpoCalendar<
  TData = Extract<Awaited<ReturnType<typeof client.ipo_calendar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipo_calendar.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ipo_calendar.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ipo_calendar.get>>, { error: null }>['data'],
          ReturnType<typeof getIpoCalendarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipo_calendar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIpoCalendarQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ipo_calendar.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKamaQueryKey(options: Parameters<typeof client.kama.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kama', '/kama', keyArgs] as const
}

export function getKamaQueryOptions(options: Parameters<typeof client.kama.get>[0]) {
  return {
    queryKey: getKamaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.kama.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useKama<
  TData = Extract<Awaited<ReturnType<typeof client.kama.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kama.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.kama.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.kama.get>>, { error: null }>['data'],
          ReturnType<typeof getKamaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.kama.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getKamaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.kama.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKeltnerQueryKey(options: Parameters<typeof client.keltner.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keltner', '/keltner', keyArgs] as const
}

export function getKeltnerQueryOptions(options: Parameters<typeof client.keltner.get>[0]) {
  return {
    queryKey: getKeltnerQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.keltner.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useKeltner<
  TData = Extract<Awaited<ReturnType<typeof client.keltner.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keltner.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.keltner.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.keltner.get>>, { error: null }>['data'],
          ReturnType<typeof getKeltnerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.keltner.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getKeltnerQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.keltner.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKeyExecutivesQueryKey(
  options?: Parameters<typeof client.key_executives.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['key_executives', '/key_executives', keyArgs] as const
}

export function getKeyExecutivesQueryOptions(
  options?: Parameters<typeof client.key_executives.get>[0],
) {
  return {
    queryKey: getKeyExecutivesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.key_executives.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useKeyExecutives<
  TData = Extract<Awaited<ReturnType<typeof client.key_executives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.key_executives.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.key_executives.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.key_executives.get>>, { error: null }>['data'],
          ReturnType<typeof getKeyExecutivesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.key_executives.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getKeyExecutivesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.key_executives.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKstQueryKey(options: Parameters<typeof client.kst.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kst', '/kst', keyArgs] as const
}

export function getKstQueryOptions(options: Parameters<typeof client.kst.get>[0]) {
  return {
    queryKey: getKstQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.kst.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useKst<
  TData = Extract<Awaited<ReturnType<typeof client.kst.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kst.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.kst.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.kst.get>>, { error: null }>['data'],
          ReturnType<typeof getKstQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.kst.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getKstQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.kst.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLastChangeEndpointQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.last_change>[0]>,
  options?: Parameters<ReturnType<typeof client.last_change>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['last_change', '/last_change/{endpoint}', toValue(params), keyArgs] as const
}

export function getLastChangeEndpointQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.last_change>[0]>,
  options?: Parameters<ReturnType<typeof client.last_change>['get']>[0],
) {
  return {
    queryKey: computed(() => getLastChangeEndpointQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .last_change(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.last_change>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.last_change>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.last_change>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLastChangeEndpointQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.last_change>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLastChangeEndpointQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .last_change(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLinearregQueryKey(options: Parameters<typeof client.linearreg.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['linearreg', '/linearreg', keyArgs] as const
}

export function getLinearregQueryOptions(options: Parameters<typeof client.linearreg.get>[0]) {
  return {
    queryKey: getLinearregQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.linearreg.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLinearreg<
  TData = Extract<Awaited<ReturnType<typeof client.linearreg.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.linearreg.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.linearreg.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.linearreg.get>>, { error: null }>['data'],
          ReturnType<typeof getLinearregQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.linearreg.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLinearregQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.linearreg.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLinearregangleQueryKey(
  options: Parameters<typeof client.linearregangle.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['linearregangle', '/linearregangle', keyArgs] as const
}

export function getLinearregangleQueryOptions(
  options: Parameters<typeof client.linearregangle.get>[0],
) {
  return {
    queryKey: getLinearregangleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.linearregangle.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLinearregangle<
  TData = Extract<Awaited<ReturnType<typeof client.linearregangle.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.linearregangle.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.linearregangle.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.linearregangle.get>>, { error: null }>['data'],
          ReturnType<typeof getLinearregangleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.linearregangle.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLinearregangleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.linearregangle.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLinearreginterceptQueryKey(
  options: Parameters<typeof client.linearregintercept.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['linearregintercept', '/linearregintercept', keyArgs] as const
}

export function getLinearreginterceptQueryOptions(
  options: Parameters<typeof client.linearregintercept.get>[0],
) {
  return {
    queryKey: getLinearreginterceptQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.linearregintercept.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.linearregintercept.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.linearregintercept.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLinearreginterceptQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.linearregintercept.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLinearreginterceptQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.linearregintercept.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLinearregslopeQueryKey(
  options: Parameters<typeof client.linearregslope.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['linearregslope', '/linearregslope', keyArgs] as const
}

export function getLinearregslopeQueryOptions(
  options: Parameters<typeof client.linearregslope.get>[0],
) {
  return {
    queryKey: getLinearregslopeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.linearregslope.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLinearregslope<
  TData = Extract<Awaited<ReturnType<typeof client.linearregslope.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.linearregslope.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.linearregslope.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.linearregslope.get>>, { error: null }>['data'],
          ReturnType<typeof getLinearregslopeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.linearregslope.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLinearregslopeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.linearregslope.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLnQueryKey(options: Parameters<typeof client.ln.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ln', '/ln', keyArgs] as const
}

export function getLnQueryOptions(options: Parameters<typeof client.ln.get>[0]) {
  return {
    queryKey: getLnQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ln.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLn<
  TData = Extract<Awaited<ReturnType<typeof client.ln.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ln.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ln.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ln.get>>, { error: null }>['data'],
          ReturnType<typeof getLnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ln.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLnQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ln.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLog10QueryKey(options: Parameters<typeof client.log10.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['log10', '/log10', keyArgs] as const
}

export function getLog10QueryOptions(options: Parameters<typeof client.log10.get>[0]) {
  return {
    queryKey: getLog10QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.log10.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLog10<
  TData = Extract<Awaited<ReturnType<typeof client.log10.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.log10.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.log10.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.log10.get>>, { error: null }>['data'],
          ReturnType<typeof getLog10QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.log10.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLog10QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.log10.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLogoQueryKey(options: Parameters<typeof client.logo.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logo', '/logo', keyArgs] as const
}

export function getLogoQueryOptions(options: Parameters<typeof client.logo.get>[0]) {
  return {
    queryKey: getLogoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.logo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLogo<
  TData = Extract<Awaited<ReturnType<typeof client.logo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.logo.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.logo.get>>, { error: null }>['data'],
          ReturnType<typeof getLogoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.logo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLogoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.logo.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMaQueryKey(options: Parameters<typeof client.ma.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ma', '/ma', keyArgs] as const
}

export function getMaQueryOptions(options: Parameters<typeof client.ma.get>[0]) {
  return {
    queryKey: getMaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ma.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMa<
  TData = Extract<Awaited<ReturnType<typeof client.ma.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ma.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ma.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ma.get>>, { error: null }>['data'],
          ReturnType<typeof getMaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ma.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ma.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMacdQueryKey(options: Parameters<typeof client.macd.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['macd', '/macd', keyArgs] as const
}

export function getMacdQueryOptions(options: Parameters<typeof client.macd.get>[0]) {
  return {
    queryKey: getMacdQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.macd.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMacd<
  TData = Extract<Awaited<ReturnType<typeof client.macd.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.macd.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.macd.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.macd.get>>, { error: null }>['data'],
          ReturnType<typeof getMacdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.macd.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMacdQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.macd.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMacdSlopeQueryKey(options: Parameters<typeof client.macd_slope.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['macd_slope', '/macd_slope', keyArgs] as const
}

export function getMacdSlopeQueryOptions(options: Parameters<typeof client.macd_slope.get>[0]) {
  return {
    queryKey: getMacdSlopeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.macd_slope.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMacdSlope<
  TData = Extract<Awaited<ReturnType<typeof client.macd_slope.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.macd_slope.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.macd_slope.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.macd_slope.get>>, { error: null }>['data'],
          ReturnType<typeof getMacdSlopeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.macd_slope.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMacdSlopeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.macd_slope.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMacdextQueryKey(options: Parameters<typeof client.macdext.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['macdext', '/macdext', keyArgs] as const
}

export function getMacdextQueryOptions(options: Parameters<typeof client.macdext.get>[0]) {
  return {
    queryKey: getMacdextQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.macdext.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMacdext<
  TData = Extract<Awaited<ReturnType<typeof client.macdext.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.macdext.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.macdext.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.macdext.get>>, { error: null }>['data'],
          ReturnType<typeof getMacdextQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.macdext.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMacdextQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.macdext.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMamaQueryKey(options: Parameters<typeof client.mama.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mama', '/mama', keyArgs] as const
}

export function getMamaQueryOptions(options: Parameters<typeof client.mama.get>[0]) {
  return {
    queryKey: getMamaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mama.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMama<
  TData = Extract<Awaited<ReturnType<typeof client.mama.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mama.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.mama.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.mama.get>>, { error: null }>['data'],
          ReturnType<typeof getMamaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.mama.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMamaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mama.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMarketCapQueryKey(options?: Parameters<typeof client.market_cap.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['market_cap', '/market_cap', keyArgs] as const
}

export function getMarketCapQueryOptions(options?: Parameters<typeof client.market_cap.get>[0]) {
  return {
    queryKey: getMarketCapQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.market_cap.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMarketCap<
  TData = Extract<Awaited<ReturnType<typeof client.market_cap.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.market_cap.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.market_cap.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.market_cap.get>>, { error: null }>['data'],
          ReturnType<typeof getMarketCapQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.market_cap.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMarketCapQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.market_cap.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMarketMoversMarketQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.market_movers>[0]>,
  options?: Parameters<ReturnType<typeof client.market_movers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['market_movers', '/market_movers/{market}', toValue(params), keyArgs] as const
}

export function getMarketMoversMarketQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.market_movers>[0]>,
  options?: Parameters<ReturnType<typeof client.market_movers>['get']>[0],
) {
  return {
    queryKey: computed(() => getMarketMoversMarketQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .market_movers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.market_movers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.market_movers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.market_movers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMarketMoversMarketQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.market_movers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMarketMoversMarketQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .market_movers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMarketStateQueryKey(options?: Parameters<typeof client.market_state.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['market_state', '/market_state', keyArgs] as const
}

export function getMarketStateQueryOptions(
  options?: Parameters<typeof client.market_state.get>[0],
) {
  return {
    queryKey: getMarketStateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.market_state.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMarketState<
  TData = Extract<Awaited<ReturnType<typeof client.market_state.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.market_state.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.market_state.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.market_state.get>>, { error: null }>['data'],
          ReturnType<typeof getMarketStateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.market_state.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMarketStateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.market_state.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMaxQueryKey(options: Parameters<typeof client.max.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['max', '/max', keyArgs] as const
}

export function getMaxQueryOptions(options: Parameters<typeof client.max.get>[0]) {
  return {
    queryKey: getMaxQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.max.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMax<
  TData = Extract<Awaited<ReturnType<typeof client.max.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.max.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.max.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.max.get>>, { error: null }>['data'],
          ReturnType<typeof getMaxQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.max.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMaxQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.max.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMaxindexQueryKey(options: Parameters<typeof client.maxindex.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['maxindex', '/maxindex', keyArgs] as const
}

export function getMaxindexQueryOptions(options: Parameters<typeof client.maxindex.get>[0]) {
  return {
    queryKey: getMaxindexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.maxindex.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMaxindex<
  TData = Extract<Awaited<ReturnType<typeof client.maxindex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.maxindex.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.maxindex.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.maxindex.get>>, { error: null }>['data'],
          ReturnType<typeof getMaxindexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.maxindex.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMaxindexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.maxindex.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMcginleyDynamicQueryKey(
  options: Parameters<typeof client.mcginley_dynamic.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mcginley_dynamic', '/mcginley_dynamic', keyArgs] as const
}

export function getMcginleyDynamicQueryOptions(
  options: Parameters<typeof client.mcginley_dynamic.get>[0],
) {
  return {
    queryKey: getMcginleyDynamicQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mcginley_dynamic.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMcginleyDynamic<
  TData = Extract<Awaited<ReturnType<typeof client.mcginley_dynamic.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mcginley_dynamic.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.mcginley_dynamic.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.mcginley_dynamic.get>>, { error: null }>['data'],
          ReturnType<typeof getMcginleyDynamicQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.mcginley_dynamic.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMcginleyDynamicQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mcginley_dynamic.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMedpriceQueryKey(options: Parameters<typeof client.medprice.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['medprice', '/medprice', keyArgs] as const
}

export function getMedpriceQueryOptions(options: Parameters<typeof client.medprice.get>[0]) {
  return {
    queryKey: getMedpriceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.medprice.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMedprice<
  TData = Extract<Awaited<ReturnType<typeof client.medprice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.medprice.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.medprice.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.medprice.get>>, { error: null }>['data'],
          ReturnType<typeof getMedpriceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.medprice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMedpriceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.medprice.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMfiQueryKey(options: Parameters<typeof client.mfi.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mfi', '/mfi', keyArgs] as const
}

export function getMfiQueryOptions(options: Parameters<typeof client.mfi.get>[0]) {
  return {
    queryKey: getMfiQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mfi.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMfi<
  TData = Extract<Awaited<ReturnType<typeof client.mfi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mfi.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.mfi.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.mfi.get>>, { error: null }>['data'],
          ReturnType<typeof getMfiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.mfi.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMfiQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mfi.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMidpointQueryKey(options: Parameters<typeof client.midpoint.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['midpoint', '/midpoint', keyArgs] as const
}

export function getMidpointQueryOptions(options: Parameters<typeof client.midpoint.get>[0]) {
  return {
    queryKey: getMidpointQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.midpoint.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMidpoint<
  TData = Extract<Awaited<ReturnType<typeof client.midpoint.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.midpoint.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.midpoint.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.midpoint.get>>, { error: null }>['data'],
          ReturnType<typeof getMidpointQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.midpoint.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMidpointQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.midpoint.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMidpriceQueryKey(options: Parameters<typeof client.midprice.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['midprice', '/midprice', keyArgs] as const
}

export function getMidpriceQueryOptions(options: Parameters<typeof client.midprice.get>[0]) {
  return {
    queryKey: getMidpriceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.midprice.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMidprice<
  TData = Extract<Awaited<ReturnType<typeof client.midprice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.midprice.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.midprice.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.midprice.get>>, { error: null }>['data'],
          ReturnType<typeof getMidpriceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.midprice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMidpriceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.midprice.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMinQueryKey(options: Parameters<typeof client.min.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['min', '/min', keyArgs] as const
}

export function getMinQueryOptions(options: Parameters<typeof client.min.get>[0]) {
  return {
    queryKey: getMinQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.min.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMin<
  TData = Extract<Awaited<ReturnType<typeof client.min.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.min.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.min.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.min.get>>, { error: null }>['data'],
          ReturnType<typeof getMinQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.min.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMinQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.min.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMinindexQueryKey(options: Parameters<typeof client.minindex.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['minindex', '/minindex', keyArgs] as const
}

export function getMinindexQueryOptions(options: Parameters<typeof client.minindex.get>[0]) {
  return {
    queryKey: getMinindexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.minindex.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMinindex<
  TData = Extract<Awaited<ReturnType<typeof client.minindex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.minindex.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.minindex.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.minindex.get>>, { error: null }>['data'],
          ReturnType<typeof getMinindexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.minindex.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMinindexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.minindex.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMinmaxQueryKey(options: Parameters<typeof client.minmax.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['minmax', '/minmax', keyArgs] as const
}

export function getMinmaxQueryOptions(options: Parameters<typeof client.minmax.get>[0]) {
  return {
    queryKey: getMinmaxQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.minmax.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMinmax<
  TData = Extract<Awaited<ReturnType<typeof client.minmax.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.minmax.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.minmax.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.minmax.get>>, { error: null }>['data'],
          ReturnType<typeof getMinmaxQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.minmax.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMinmaxQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.minmax.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMinmaxindexQueryKey(options: Parameters<typeof client.minmaxindex.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['minmaxindex', '/minmaxindex', keyArgs] as const
}

export function getMinmaxindexQueryOptions(options: Parameters<typeof client.minmaxindex.get>[0]) {
  return {
    queryKey: getMinmaxindexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.minmaxindex.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMinmaxindex<
  TData = Extract<Awaited<ReturnType<typeof client.minmaxindex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.minmaxindex.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.minmaxindex.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.minmaxindex.get>>, { error: null }>['data'],
          ReturnType<typeof getMinmaxindexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.minmaxindex.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMinmaxindexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.minmaxindex.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMinusDiQueryKey(options: Parameters<typeof client.minus_di.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['minus_di', '/minus_di', keyArgs] as const
}

export function getMinusDiQueryOptions(options: Parameters<typeof client.minus_di.get>[0]) {
  return {
    queryKey: getMinusDiQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.minus_di.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMinusDi<
  TData = Extract<Awaited<ReturnType<typeof client.minus_di.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.minus_di.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.minus_di.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.minus_di.get>>, { error: null }>['data'],
          ReturnType<typeof getMinusDiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.minus_di.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMinusDiQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.minus_di.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMinusDmQueryKey(options: Parameters<typeof client.minus_dm.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['minus_dm', '/minus_dm', keyArgs] as const
}

export function getMinusDmQueryOptions(options: Parameters<typeof client.minus_dm.get>[0]) {
  return {
    queryKey: getMinusDmQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.minus_dm.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMinusDm<
  TData = Extract<Awaited<ReturnType<typeof client.minus_dm.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.minus_dm.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.minus_dm.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.minus_dm.get>>, { error: null }>['data'],
          ReturnType<typeof getMinusDmQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.minus_dm.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMinusDmQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.minus_dm.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMomQueryKey(options: Parameters<typeof client.mom.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mom', '/mom', keyArgs] as const
}

export function getMomQueryOptions(options: Parameters<typeof client.mom.get>[0]) {
  return {
    queryKey: getMomQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mom.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMom<
  TData = Extract<Awaited<ReturnType<typeof client.mom.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mom.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.mom.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.mom.get>>, { error: null }>['data'],
          ReturnType<typeof getMomQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.mom.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMomQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mom.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMoneyMarketFundsListQueryKey(
  options?: Parameters<typeof client.money_market_funds.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['money_market_funds', '/money_market_funds/list', keyArgs] as const
}

export function getMoneyMarketFundsListQueryOptions(
  options?: Parameters<typeof client.money_market_funds.list.get>[0],
) {
  return {
    queryKey: getMoneyMarketFundsListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.money_market_funds.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.money_market_funds.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.money_market_funds.list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMoneyMarketFundsListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.money_market_funds.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMoneyMarketFundsListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.money_market_funds.list.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMoneyMarketFundsWorldQueryKey(
  options?: Parameters<typeof client.money_market_funds.world.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['money_market_funds', '/money_market_funds/world', keyArgs] as const
}

export function getMoneyMarketFundsWorldQueryOptions(
  options?: Parameters<typeof client.money_market_funds.world.get>[0],
) {
  return {
    queryKey: getMoneyMarketFundsWorldQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.money_market_funds.world.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.money_market_funds.world.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.money_market_funds.world.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMoneyMarketFundsWorldQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.money_market_funds.world.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMoneyMarketFundsWorldQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.money_market_funds.world.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMultQueryKey(options: Parameters<typeof client.mult.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mult', '/mult', keyArgs] as const
}

export function getMultQueryOptions(options: Parameters<typeof client.mult.get>[0]) {
  return {
    queryKey: getMultQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mult.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMult<
  TData = Extract<Awaited<ReturnType<typeof client.mult.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mult.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.mult.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.mult.get>>, { error: null }>['data'],
          ReturnType<typeof getMultQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.mult.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMultQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mult.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMutualFundsFamilyQueryKey(
  options?: Parameters<typeof client.mutual_funds.family.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mutual_funds', '/mutual_funds/family', keyArgs] as const
}

export function getMutualFundsFamilyQueryOptions(
  options?: Parameters<typeof client.mutual_funds.family.get>[0],
) {
  return {
    queryKey: getMutualFundsFamilyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mutual_funds.family.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.mutual_funds.family.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.mutual_funds.family.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMutualFundsFamilyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.family.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMutualFundsFamilyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mutual_funds.family.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMutualFundsListQueryKey(
  options?: Parameters<typeof client.mutual_funds.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mutual_funds', '/mutual_funds/list', keyArgs] as const
}

export function getMutualFundsListQueryOptions(
  options?: Parameters<typeof client.mutual_funds.list.get>[0],
) {
  return {
    queryKey: getMutualFundsListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mutual_funds.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.mutual_funds.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.mutual_funds.list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMutualFundsListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMutualFundsListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mutual_funds.list.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMutualFundsTypeQueryKey(
  options?: Parameters<typeof client.mutual_funds.type.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mutual_funds', '/mutual_funds/type', keyArgs] as const
}

export function getMutualFundsTypeQueryOptions(
  options?: Parameters<typeof client.mutual_funds.type.get>[0],
) {
  return {
    queryKey: getMutualFundsTypeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mutual_funds.type.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.mutual_funds.type.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.mutual_funds.type.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMutualFundsTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.type.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMutualFundsTypeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mutual_funds.type.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMutualFundsWorldQueryKey(
  options?: Parameters<typeof client.mutual_funds.world.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mutual_funds', '/mutual_funds/world', keyArgs] as const
}

export function getMutualFundsWorldQueryOptions(
  options?: Parameters<typeof client.mutual_funds.world.get>[0],
) {
  return {
    queryKey: getMutualFundsWorldQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mutual_funds.world.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.mutual_funds.world.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.mutual_funds.world.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMutualFundsWorldQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.world.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMutualFundsWorldQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mutual_funds.world.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMutualFundsWorldCompositionQueryKey(
  options?: Parameters<typeof client.mutual_funds.world.composition.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mutual_funds', '/mutual_funds/world/composition', keyArgs] as const
}

export function getMutualFundsWorldCompositionQueryOptions(
  options?: Parameters<typeof client.mutual_funds.world.composition.get>[0],
) {
  return {
    queryKey: getMutualFundsWorldCompositionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mutual_funds.world.composition.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.mutual_funds.world.composition.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.mutual_funds.world.composition.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMutualFundsWorldCompositionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getMutualFundsWorldCompositionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mutual_funds.world.composition.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getMutualFundsWorldPerformanceQueryOptions(
  options?: Parameters<typeof client.mutual_funds.world.performance.get>[0],
) {
  return {
    queryKey: getMutualFundsWorldPerformanceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mutual_funds.world.performance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.mutual_funds.world.performance.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.mutual_funds.world.performance.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMutualFundsWorldPerformanceQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getMutualFundsWorldPerformanceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mutual_funds.world.performance.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getMutualFundsWorldPurchaseInfoQueryOptions(
  options?: Parameters<typeof client.mutual_funds.world.purchase_info.get>[0],
) {
  return {
    queryKey: getMutualFundsWorldPurchaseInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mutual_funds.world.purchase_info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.mutual_funds.world.purchase_info.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.mutual_funds.world.purchase_info.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMutualFundsWorldPurchaseInfoQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getMutualFundsWorldPurchaseInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mutual_funds.world.purchase_info.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getMutualFundsWorldRatingsQueryOptions(
  options?: Parameters<typeof client.mutual_funds.world.ratings.get>[0],
) {
  return {
    queryKey: getMutualFundsWorldRatingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mutual_funds.world.ratings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.mutual_funds.world.ratings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.mutual_funds.world.ratings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMutualFundsWorldRatingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.world.ratings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMutualFundsWorldRatingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mutual_funds.world.ratings.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMutualFundsWorldRiskQueryKey(
  options?: Parameters<typeof client.mutual_funds.world.risk.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mutual_funds', '/mutual_funds/world/risk', keyArgs] as const
}

export function getMutualFundsWorldRiskQueryOptions(
  options?: Parameters<typeof client.mutual_funds.world.risk.get>[0],
) {
  return {
    queryKey: getMutualFundsWorldRiskQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mutual_funds.world.risk.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.mutual_funds.world.risk.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.mutual_funds.world.risk.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMutualFundsWorldRiskQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.world.risk.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMutualFundsWorldRiskQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mutual_funds.world.risk.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMutualFundsWorldSummaryQueryKey(
  options?: Parameters<typeof client.mutual_funds.world.summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mutual_funds', '/mutual_funds/world/summary', keyArgs] as const
}

export function getMutualFundsWorldSummaryQueryOptions(
  options?: Parameters<typeof client.mutual_funds.world.summary.get>[0],
) {
  return {
    queryKey: getMutualFundsWorldSummaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mutual_funds.world.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.mutual_funds.world.summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.mutual_funds.world.summary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMutualFundsWorldSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mutual_funds.world.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMutualFundsWorldSummaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mutual_funds.world.summary.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMutualFundsWorldSustainabilityQueryKey(
  options?: Parameters<typeof client.mutual_funds.world.sustainability.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mutual_funds', '/mutual_funds/world/sustainability', keyArgs] as const
}

export function getMutualFundsWorldSustainabilityQueryOptions(
  options?: Parameters<typeof client.mutual_funds.world.sustainability.get>[0],
) {
  return {
    queryKey: getMutualFundsWorldSustainabilityQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mutual_funds.world.sustainability.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.mutual_funds.world.sustainability.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.mutual_funds.world.sustainability.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMutualFundsWorldSustainabilityQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getMutualFundsWorldSustainabilityQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mutual_funds.world.sustainability.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNatrQueryKey(options: Parameters<typeof client.natr.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['natr', '/natr', keyArgs] as const
}

export function getNatrQueryOptions(options: Parameters<typeof client.natr.get>[0]) {
  return {
    queryKey: getNatrQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.natr.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNatr<
  TData = Extract<Awaited<ReturnType<typeof client.natr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.natr.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.natr.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.natr.get>>, { error: null }>['data'],
          ReturnType<typeof getNatrQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.natr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNatrQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.natr.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getObvQueryKey(options: Parameters<typeof client.obv.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['obv', '/obv', keyArgs] as const
}

export function getObvQueryOptions(options: Parameters<typeof client.obv.get>[0]) {
  return {
    queryKey: getObvQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.obv.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useObv<
  TData = Extract<Awaited<ReturnType<typeof client.obv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.obv.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.obv.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.obv.get>>, { error: null }>['data'],
          ReturnType<typeof getObvQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.obv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getObvQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.obv.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPercentBQueryKey(options: Parameters<typeof client.percent_b.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['percent_b', '/percent_b', keyArgs] as const
}

export function getPercentBQueryOptions(options: Parameters<typeof client.percent_b.get>[0]) {
  return {
    queryKey: getPercentBQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.percent_b.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePercentB<
  TData = Extract<Awaited<ReturnType<typeof client.percent_b.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.percent_b.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.percent_b.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.percent_b.get>>, { error: null }>['data'],
          ReturnType<typeof getPercentBQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.percent_b.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPercentBQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.percent_b.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPivotPointsHlQueryKey(
  options: Parameters<typeof client.pivot_points_hl.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pivot_points_hl', '/pivot_points_hl', keyArgs] as const
}

export function getPivotPointsHlQueryOptions(
  options: Parameters<typeof client.pivot_points_hl.get>[0],
) {
  return {
    queryKey: getPivotPointsHlQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pivot_points_hl.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePivotPointsHl<
  TData = Extract<Awaited<ReturnType<typeof client.pivot_points_hl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pivot_points_hl.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.pivot_points_hl.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.pivot_points_hl.get>>, { error: null }>['data'],
          ReturnType<typeof getPivotPointsHlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pivot_points_hl.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPivotPointsHlQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pivot_points_hl.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPlusDiQueryKey(options: Parameters<typeof client.plus_di.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plus_di', '/plus_di', keyArgs] as const
}

export function getPlusDiQueryOptions(options: Parameters<typeof client.plus_di.get>[0]) {
  return {
    queryKey: getPlusDiQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.plus_di.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlusDi<
  TData = Extract<Awaited<ReturnType<typeof client.plus_di.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plus_di.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.plus_di.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.plus_di.get>>, { error: null }>['data'],
          ReturnType<typeof getPlusDiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.plus_di.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlusDiQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.plus_di.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPlusDmQueryKey(options: Parameters<typeof client.plus_dm.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plus_dm', '/plus_dm', keyArgs] as const
}

export function getPlusDmQueryOptions(options: Parameters<typeof client.plus_dm.get>[0]) {
  return {
    queryKey: getPlusDmQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.plus_dm.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlusDm<
  TData = Extract<Awaited<ReturnType<typeof client.plus_dm.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plus_dm.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.plus_dm.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.plus_dm.get>>, { error: null }>['data'],
          ReturnType<typeof getPlusDmQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.plus_dm.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlusDmQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.plus_dm.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPpoQueryKey(options: Parameters<typeof client.ppo.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ppo', '/ppo', keyArgs] as const
}

export function getPpoQueryOptions(options: Parameters<typeof client.ppo.get>[0]) {
  return {
    queryKey: getPpoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ppo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePpo<
  TData = Extract<Awaited<ReturnType<typeof client.ppo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ppo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ppo.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ppo.get>>, { error: null }>['data'],
          ReturnType<typeof getPpoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ppo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPpoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ppo.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPressReleasesQueryKey(
  options?: Parameters<typeof client.press_releases.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['press_releases', '/press_releases', keyArgs] as const
}

export function getPressReleasesQueryOptions(
  options?: Parameters<typeof client.press_releases.get>[0],
) {
  return {
    queryKey: getPressReleasesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.press_releases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePressReleases<
  TData = Extract<Awaited<ReturnType<typeof client.press_releases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.press_releases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.press_releases.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.press_releases.get>>, { error: null }>['data'],
          ReturnType<typeof getPressReleasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.press_releases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPressReleasesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.press_releases.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPriceQueryKey(options?: Parameters<typeof client.price.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['price', '/price', keyArgs] as const
}

export function getPriceQueryOptions(options?: Parameters<typeof client.price.get>[0]) {
  return {
    queryKey: getPriceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.price.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePrice<
  TData = Extract<Awaited<ReturnType<typeof client.price.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.price.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.price.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.price.get>>, { error: null }>['data'],
          ReturnType<typeof getPriceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.price.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPriceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.price.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPriceTargetQueryKey(options?: Parameters<typeof client.price_target.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['price_target', '/price_target', keyArgs] as const
}

export function getPriceTargetQueryOptions(
  options?: Parameters<typeof client.price_target.get>[0],
) {
  return {
    queryKey: getPriceTargetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.price_target.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePriceTarget<
  TData = Extract<Awaited<ReturnType<typeof client.price_target.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.price_target.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.price_target.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.price_target.get>>, { error: null }>['data'],
          ReturnType<typeof getPriceTargetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.price_target.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPriceTargetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.price_target.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProfileQueryKey(options?: Parameters<typeof client.profile.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['profile', '/profile', keyArgs] as const
}

export function getProfileQueryOptions(options?: Parameters<typeof client.profile.get>[0]) {
  return {
    queryKey: getProfileQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProfile<
  TData = Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
          ReturnType<typeof getProfileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProfileQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.profile.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQuoteQueryKey(options?: Parameters<typeof client.quote.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quote', '/quote', keyArgs] as const
}

export function getQuoteQueryOptions(options?: Parameters<typeof client.quote.get>[0]) {
  return {
    queryKey: getQuoteQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.quote.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQuote<
  TData = Extract<Awaited<ReturnType<typeof client.quote.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quote.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.quote.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.quote.get>>, { error: null }>['data'],
          ReturnType<typeof getQuoteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quote.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuoteQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.quote.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRecommendationsQueryKey(
  options?: Parameters<typeof client.recommendations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recommendations', '/recommendations', keyArgs] as const
}

export function getRecommendationsQueryOptions(
  options?: Parameters<typeof client.recommendations.get>[0],
) {
  return {
    queryKey: getRecommendationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recommendations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRecommendations<
  TData = Extract<Awaited<ReturnType<typeof client.recommendations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.recommendations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.recommendations.get>>, { error: null }>['data'],
          ReturnType<typeof getRecommendationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recommendations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecommendationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recommendations.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRevenueEstimateQueryKey(
  options?: Parameters<typeof client.revenue_estimate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['revenue_estimate', '/revenue_estimate', keyArgs] as const
}

export function getRevenueEstimateQueryOptions(
  options?: Parameters<typeof client.revenue_estimate.get>[0],
) {
  return {
    queryKey: getRevenueEstimateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.revenue_estimate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRevenueEstimate<
  TData = Extract<Awaited<ReturnType<typeof client.revenue_estimate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.revenue_estimate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.revenue_estimate.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.revenue_estimate.get>>, { error: null }>['data'],
          ReturnType<typeof getRevenueEstimateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.revenue_estimate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRevenueEstimateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.revenue_estimate.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRocQueryKey(options: Parameters<typeof client.roc.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['roc', '/roc', keyArgs] as const
}

export function getRocQueryOptions(options: Parameters<typeof client.roc.get>[0]) {
  return {
    queryKey: getRocQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.roc.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRoc<
  TData = Extract<Awaited<ReturnType<typeof client.roc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roc.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.roc.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.roc.get>>, { error: null }>['data'],
          ReturnType<typeof getRocQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.roc.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRocQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.roc.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRocpQueryKey(options: Parameters<typeof client.rocp.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rocp', '/rocp', keyArgs] as const
}

export function getRocpQueryOptions(options: Parameters<typeof client.rocp.get>[0]) {
  return {
    queryKey: getRocpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rocp.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRocp<
  TData = Extract<Awaited<ReturnType<typeof client.rocp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rocp.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.rocp.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.rocp.get>>, { error: null }>['data'],
          ReturnType<typeof getRocpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.rocp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRocpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rocp.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRocrQueryKey(options: Parameters<typeof client.rocr.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rocr', '/rocr', keyArgs] as const
}

export function getRocrQueryOptions(options: Parameters<typeof client.rocr.get>[0]) {
  return {
    queryKey: getRocrQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rocr.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRocr<
  TData = Extract<Awaited<ReturnType<typeof client.rocr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rocr.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.rocr.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.rocr.get>>, { error: null }>['data'],
          ReturnType<typeof getRocrQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.rocr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRocrQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rocr.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRocr100QueryKey(options: Parameters<typeof client.rocr100.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rocr100', '/rocr100', keyArgs] as const
}

export function getRocr100QueryOptions(options: Parameters<typeof client.rocr100.get>[0]) {
  return {
    queryKey: getRocr100QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rocr100.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRocr100<
  TData = Extract<Awaited<ReturnType<typeof client.rocr100.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rocr100.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.rocr100.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.rocr100.get>>, { error: null }>['data'],
          ReturnType<typeof getRocr100QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.rocr100.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRocr100QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rocr100.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRsiQueryKey(options: Parameters<typeof client.rsi.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rsi', '/rsi', keyArgs] as const
}

export function getRsiQueryOptions(options: Parameters<typeof client.rsi.get>[0]) {
  return {
    queryKey: getRsiQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rsi.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRsi<
  TData = Extract<Awaited<ReturnType<typeof client.rsi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rsi.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.rsi.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.rsi.get>>, { error: null }>['data'],
          ReturnType<typeof getRsiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.rsi.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRsiQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rsi.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRvolQueryKey(options: Parameters<typeof client.rvol.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rvol', '/rvol', keyArgs] as const
}

export function getRvolQueryOptions(options: Parameters<typeof client.rvol.get>[0]) {
  return {
    queryKey: getRvolQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rvol.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRvol<
  TData = Extract<Awaited<ReturnType<typeof client.rvol.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rvol.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.rvol.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.rvol.get>>, { error: null }>['data'],
          ReturnType<typeof getRvolQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.rvol.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRvolQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rvol.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSanctionsSourceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sanctions>[0]>,
) {
  return ['sanctions', '/sanctions/{source}', toValue(params)] as const
}

export function getSanctionsSourceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sanctions>[0]>,
  options?: Parameters<ReturnType<typeof client.sanctions>['get']>[0],
) {
  return {
    queryKey: computed(() => getSanctionsSourceQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sanctions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSanctionsSource<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sanctions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sanctions>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sanctions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sanctions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sanctions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSanctionsSourceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sanctions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSanctionsSourceQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sanctions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSarQueryKey(options: Parameters<typeof client.sar.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sar', '/sar', keyArgs] as const
}

export function getSarQueryOptions(options: Parameters<typeof client.sar.get>[0]) {
  return {
    queryKey: getSarQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sar.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSar<
  TData = Extract<Awaited<ReturnType<typeof client.sar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sar.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sar.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sar.get>>, { error: null }>['data'],
          ReturnType<typeof getSarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSarQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sar.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSarextQueryKey(options: Parameters<typeof client.sarext.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sarext', '/sarext', keyArgs] as const
}

export function getSarextQueryOptions(options: Parameters<typeof client.sarext.get>[0]) {
  return {
    queryKey: getSarextQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sarext.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSarext<
  TData = Extract<Awaited<ReturnType<typeof client.sarext.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sarext.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sarext.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sarext.get>>, { error: null }>['data'],
          ReturnType<typeof getSarextQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sarext.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSarextQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sarext.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSmaQueryKey(options: Parameters<typeof client.sma.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sma', '/sma', keyArgs] as const
}

export function getSmaQueryOptions(options: Parameters<typeof client.sma.get>[0]) {
  return {
    queryKey: getSmaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sma.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSma<
  TData = Extract<Awaited<ReturnType<typeof client.sma.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sma.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sma.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sma.get>>, { error: null }>['data'],
          ReturnType<typeof getSmaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sma.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSmaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sma.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSplitsQueryKey(options?: Parameters<typeof client.splits.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['splits', '/splits', keyArgs] as const
}

export function getSplitsQueryOptions(options?: Parameters<typeof client.splits.get>[0]) {
  return {
    queryKey: getSplitsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.splits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSplits<
  TData = Extract<Awaited<ReturnType<typeof client.splits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.splits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.splits.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.splits.get>>, { error: null }>['data'],
          ReturnType<typeof getSplitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.splits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSplitsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.splits.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSplitsCalendarQueryKey(
  options?: Parameters<typeof client.splits_calendar.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['splits_calendar', '/splits_calendar', keyArgs] as const
}

export function getSplitsCalendarQueryOptions(
  options?: Parameters<typeof client.splits_calendar.get>[0],
) {
  return {
    queryKey: getSplitsCalendarQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.splits_calendar.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSplitsCalendar<
  TData = Extract<Awaited<ReturnType<typeof client.splits_calendar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.splits_calendar.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.splits_calendar.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.splits_calendar.get>>, { error: null }>['data'],
          ReturnType<typeof getSplitsCalendarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.splits_calendar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSplitsCalendarQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.splits_calendar.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSqrtQueryKey(options: Parameters<typeof client.sqrt.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sqrt', '/sqrt', keyArgs] as const
}

export function getSqrtQueryOptions(options: Parameters<typeof client.sqrt.get>[0]) {
  return {
    queryKey: getSqrtQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sqrt.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSqrt<
  TData = Extract<Awaited<ReturnType<typeof client.sqrt.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sqrt.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sqrt.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sqrt.get>>, { error: null }>['data'],
          ReturnType<typeof getSqrtQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sqrt.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSqrtQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sqrt.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatisticsQueryKey(options?: Parameters<typeof client.statistics.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statistics', '/statistics', keyArgs] as const
}

export function getStatisticsQueryOptions(options?: Parameters<typeof client.statistics.get>[0]) {
  return {
    queryKey: getStatisticsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.statistics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatistics<
  TData = Extract<Awaited<ReturnType<typeof client.statistics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.statistics.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.statistics.get>>, { error: null }>['data'],
          ReturnType<typeof getStatisticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statistics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatisticsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.statistics.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStddevQueryKey(options: Parameters<typeof client.stddev.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stddev', '/stddev', keyArgs] as const
}

export function getStddevQueryOptions(options: Parameters<typeof client.stddev.get>[0]) {
  return {
    queryKey: getStddevQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stddev.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStddev<
  TData = Extract<Awaited<ReturnType<typeof client.stddev.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stddev.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stddev.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stddev.get>>, { error: null }>['data'],
          ReturnType<typeof getStddevQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stddev.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStddevQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stddev.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStochQueryKey(options: Parameters<typeof client.stoch.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stoch', '/stoch', keyArgs] as const
}

export function getStochQueryOptions(options: Parameters<typeof client.stoch.get>[0]) {
  return {
    queryKey: getStochQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stoch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStoch<
  TData = Extract<Awaited<ReturnType<typeof client.stoch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stoch.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stoch.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stoch.get>>, { error: null }>['data'],
          ReturnType<typeof getStochQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stoch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStochQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stoch.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStochfQueryKey(options: Parameters<typeof client.stochf.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stochf', '/stochf', keyArgs] as const
}

export function getStochfQueryOptions(options: Parameters<typeof client.stochf.get>[0]) {
  return {
    queryKey: getStochfQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stochf.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStochf<
  TData = Extract<Awaited<ReturnType<typeof client.stochf.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stochf.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stochf.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stochf.get>>, { error: null }>['data'],
          ReturnType<typeof getStochfQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stochf.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStochfQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stochf.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStochrsiQueryKey(options: Parameters<typeof client.stochrsi.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stochrsi', '/stochrsi', keyArgs] as const
}

export function getStochrsiQueryOptions(options: Parameters<typeof client.stochrsi.get>[0]) {
  return {
    queryKey: getStochrsiQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stochrsi.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStochrsi<
  TData = Extract<Awaited<ReturnType<typeof client.stochrsi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stochrsi.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stochrsi.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stochrsi.get>>, { error: null }>['data'],
          ReturnType<typeof getStochrsiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stochrsi.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStochrsiQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stochrsi.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStocksQueryKey(options?: Parameters<typeof client.stocks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks', keyArgs] as const
}

export function getStocksQueryOptions(options?: Parameters<typeof client.stocks.get>[0]) {
  return {
    queryKey: getStocksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stocks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStocks<
  TData = Extract<Awaited<ReturnType<typeof client.stocks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stocks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stocks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stocks.get>>, { error: null }>['data'],
          ReturnType<typeof getStocksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStocksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stocks.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSubQueryKey(options: Parameters<typeof client.sub.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sub', '/sub', keyArgs] as const
}

export function getSubQueryOptions(options: Parameters<typeof client.sub.get>[0]) {
  return {
    queryKey: getSubQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sub.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSub<
  TData = Extract<Awaited<ReturnType<typeof client.sub.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sub.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sub.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sub.get>>, { error: null }>['data'],
          ReturnType<typeof getSubQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sub.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSubQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sub.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSumQueryKey(options: Parameters<typeof client.sum.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sum', '/sum', keyArgs] as const
}

export function getSumQueryOptions(options: Parameters<typeof client.sum.get>[0]) {
  return {
    queryKey: getSumQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sum.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSum<
  TData = Extract<Awaited<ReturnType<typeof client.sum.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sum.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sum.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sum.get>>, { error: null }>['data'],
          ReturnType<typeof getSumQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sum.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSumQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sum.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSupertrendQueryKey(options: Parameters<typeof client.supertrend.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['supertrend', '/supertrend', keyArgs] as const
}

export function getSupertrendQueryOptions(options: Parameters<typeof client.supertrend.get>[0]) {
  return {
    queryKey: getSupertrendQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.supertrend.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSupertrend<
  TData = Extract<Awaited<ReturnType<typeof client.supertrend.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.supertrend.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.supertrend.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.supertrend.get>>, { error: null }>['data'],
          ReturnType<typeof getSupertrendQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.supertrend.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSupertrendQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.supertrend.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSupertrendHeikinashicandlesQueryKey(
  options: Parameters<typeof client.supertrend_heikinashicandles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['supertrend_heikinashicandles', '/supertrend_heikinashicandles', keyArgs] as const
}

export function getSupertrendHeikinashicandlesQueryOptions(
  options: Parameters<typeof client.supertrend_heikinashicandles.get>[0],
) {
  return {
    queryKey: getSupertrendHeikinashicandlesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.supertrend_heikinashicandles.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.supertrend_heikinashicandles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.supertrend_heikinashicandles.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSupertrendHeikinashicandlesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getSupertrendHeikinashicandlesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.supertrend_heikinashicandles.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSymbolSearchQueryKey(options: Parameters<typeof client.symbol_search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['symbol_search', '/symbol_search', keyArgs] as const
}

export function getSymbolSearchQueryOptions(
  options: Parameters<typeof client.symbol_search.get>[0],
) {
  return {
    queryKey: getSymbolSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.symbol_search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSymbolSearch<
  TData = Extract<Awaited<ReturnType<typeof client.symbol_search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.symbol_search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.symbol_search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.symbol_search.get>>, { error: null }>['data'],
          ReturnType<typeof getSymbolSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.symbol_search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSymbolSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.symbol_search.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getT3maQueryKey(options: Parameters<typeof client.t3ma.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['t3ma', '/t3ma', keyArgs] as const
}

export function getT3maQueryOptions(options: Parameters<typeof client.t3ma.get>[0]) {
  return {
    queryKey: getT3maQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.t3ma.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useT3ma<
  TData = Extract<Awaited<ReturnType<typeof client.t3ma.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.t3ma.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.t3ma.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.t3ma.get>>, { error: null }>['data'],
          ReturnType<typeof getT3maQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.t3ma.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getT3maQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.t3ma.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTaxInfoQueryKey(options?: Parameters<typeof client.tax_info.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tax_info', '/tax_info', keyArgs] as const
}

export function getTaxInfoQueryOptions(options?: Parameters<typeof client.tax_info.get>[0]) {
  return {
    queryKey: getTaxInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tax_info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTaxInfo<
  TData = Extract<Awaited<ReturnType<typeof client.tax_info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tax_info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tax_info.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tax_info.get>>, { error: null }>['data'],
          ReturnType<typeof getTaxInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tax_info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTaxInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tax_info.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTechnicalIndicatorsQueryKey() {
  return ['technical_indicators', '/technical_indicators'] as const
}

export function getTechnicalIndicatorsQueryOptions(
  options?: Parameters<typeof client.technical_indicators.get>[0],
) {
  return {
    queryKey: getTechnicalIndicatorsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.technical_indicators.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.technical_indicators.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.technical_indicators.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTechnicalIndicatorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.technical_indicators.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTechnicalIndicatorsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.technical_indicators.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTemaQueryKey(options: Parameters<typeof client.tema.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tema', '/tema', keyArgs] as const
}

export function getTemaQueryOptions(options: Parameters<typeof client.tema.get>[0]) {
  return {
    queryKey: getTemaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tema.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTema<
  TData = Extract<Awaited<ReturnType<typeof client.tema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tema.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tema.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tema.get>>, { error: null }>['data'],
          ReturnType<typeof getTemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.tema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTemaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tema.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTimeSeriesQueryKey(options: Parameters<typeof client.time_series.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['time_series', '/time_series', keyArgs] as const
}

export function getTimeSeriesQueryOptions(options: Parameters<typeof client.time_series.get>[0]) {
  return {
    queryKey: getTimeSeriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.time_series.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTimeSeries<
  TData = Extract<Awaited<ReturnType<typeof client.time_series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_series.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.time_series.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.time_series.get>>, { error: null }>['data'],
          ReturnType<typeof getTimeSeriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.time_series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTimeSeriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.time_series.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTimeSeriesCrossQueryKey(
  options: Parameters<typeof client.time_series.cross.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['time_series', '/time_series/cross', keyArgs] as const
}

export function getTimeSeriesCrossQueryOptions(
  options: Parameters<typeof client.time_series.cross.get>[0],
) {
  return {
    queryKey: getTimeSeriesCrossQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.time_series.cross.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.time_series.cross.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.time_series.cross.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTimeSeriesCrossQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.time_series.cross.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTimeSeriesCrossQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.time_series.cross.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTrangeQueryKey(options: Parameters<typeof client.trange.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['trange', '/trange', keyArgs] as const
}

export function getTrangeQueryOptions(options: Parameters<typeof client.trange.get>[0]) {
  return {
    queryKey: getTrangeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.trange.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTrange<
  TData = Extract<Awaited<ReturnType<typeof client.trange.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trange.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.trange.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.trange.get>>, { error: null }>['data'],
          ReturnType<typeof getTrangeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.trange.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTrangeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.trange.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTrimaQueryKey(options: Parameters<typeof client.trima.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['trima', '/trima', keyArgs] as const
}

export function getTrimaQueryOptions(options: Parameters<typeof client.trima.get>[0]) {
  return {
    queryKey: getTrimaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.trima.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTrima<
  TData = Extract<Awaited<ReturnType<typeof client.trima.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trima.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.trima.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.trima.get>>, { error: null }>['data'],
          ReturnType<typeof getTrimaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.trima.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTrimaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.trima.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTsfQueryKey(options: Parameters<typeof client.tsf.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tsf', '/tsf', keyArgs] as const
}

export function getTsfQueryOptions(options: Parameters<typeof client.tsf.get>[0]) {
  return {
    queryKey: getTsfQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tsf.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTsf<
  TData = Extract<Awaited<ReturnType<typeof client.tsf.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tsf.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tsf.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tsf.get>>, { error: null }>['data'],
          ReturnType<typeof getTsfQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.tsf.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTsfQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tsf.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTyppriceQueryKey(options: Parameters<typeof client.typprice.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['typprice', '/typprice', keyArgs] as const
}

export function getTyppriceQueryOptions(options: Parameters<typeof client.typprice.get>[0]) {
  return {
    queryKey: getTyppriceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.typprice.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTypprice<
  TData = Extract<Awaited<ReturnType<typeof client.typprice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.typprice.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.typprice.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.typprice.get>>, { error: null }>['data'],
          ReturnType<typeof getTyppriceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.typprice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTyppriceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.typprice.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUltoscQueryKey(options: Parameters<typeof client.ultosc.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ultosc', '/ultosc', keyArgs] as const
}

export function getUltoscQueryOptions(options: Parameters<typeof client.ultosc.get>[0]) {
  return {
    queryKey: getUltoscQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ultosc.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUltosc<
  TData = Extract<Awaited<ReturnType<typeof client.ultosc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ultosc.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ultosc.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ultosc.get>>, { error: null }>['data'],
          ReturnType<typeof getUltoscQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ultosc.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUltoscQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ultosc.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVarQueryKey(options: Parameters<typeof client.var.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['var', '/var', keyArgs] as const
}

export function getVarQueryOptions(options: Parameters<typeof client.var.get>[0]) {
  return {
    queryKey: getVarQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.var.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVar<
  TData = Extract<Awaited<ReturnType<typeof client.var.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.var.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.var.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.var.get>>, { error: null }>['data'],
          ReturnType<typeof getVarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.var.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVarQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.var.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVwapQueryKey(options: Parameters<typeof client.vwap.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vwap', '/vwap', keyArgs] as const
}

export function getVwapQueryOptions(options: Parameters<typeof client.vwap.get>[0]) {
  return {
    queryKey: getVwapQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.vwap.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVwap<
  TData = Extract<Awaited<ReturnType<typeof client.vwap.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vwap.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.vwap.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.vwap.get>>, { error: null }>['data'],
          ReturnType<typeof getVwapQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.vwap.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVwapQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.vwap.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWclpriceQueryKey(options: Parameters<typeof client.wclprice.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wclprice', '/wclprice', keyArgs] as const
}

export function getWclpriceQueryOptions(options: Parameters<typeof client.wclprice.get>[0]) {
  return {
    queryKey: getWclpriceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wclprice.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWclprice<
  TData = Extract<Awaited<ReturnType<typeof client.wclprice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wclprice.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.wclprice.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.wclprice.get>>, { error: null }>['data'],
          ReturnType<typeof getWclpriceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wclprice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWclpriceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wclprice.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWillrQueryKey(options: Parameters<typeof client.willr.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['willr', '/willr', keyArgs] as const
}

export function getWillrQueryOptions(options: Parameters<typeof client.willr.get>[0]) {
  return {
    queryKey: getWillrQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.willr.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWillr<
  TData = Extract<Awaited<ReturnType<typeof client.willr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.willr.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.willr.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.willr.get>>, { error: null }>['data'],
          ReturnType<typeof getWillrQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.willr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWillrQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.willr.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWmaQueryKey(options: Parameters<typeof client.wma.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wma', '/wma', keyArgs] as const
}

export function getWmaQueryOptions(options: Parameters<typeof client.wma.get>[0]) {
  return {
    queryKey: getWmaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wma.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWma<
  TData = Extract<Awaited<ReturnType<typeof client.wma.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wma.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.wma.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.wma.get>>, { error: null }>['data'],
          ReturnType<typeof getWmaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.wma.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWmaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wma.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
