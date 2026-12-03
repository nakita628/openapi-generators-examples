import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getBenzingaKey() {
  return ['benzinga'] as const
}

export function getConsumerSpendingKey() {
  return ['consumer-spending'] as const
}

export function getCryptoKey() {
  return ['crypto'] as const
}

export function getEtfGlobalKey() {
  return ['etf-global'] as const
}

export function getFedKey() {
  return ['fed'] as const
}

export function getForexKey() {
  return ['forex'] as const
}

export function getFuturesKey() {
  return ['futures'] as const
}

export function getOptionsKey() {
  return ['options'] as const
}

export function getStocksKey() {
  return ['stocks'] as const
}

export function getTmxKey() {
  return ['tmx'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getV3Key() {
  return ['v3'] as const
}

export function getVXKey() {
  return ['vX'] as const
}

export function getBenzingaV1AnalystInsightsQueryKey(
  options?: Parameters<(typeof client.benzinga.v1)['analyst-insights']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['benzinga', '/benzinga/v1/analyst-insights', keyArgs] as const
}

export function getBenzingaV1AnalystInsightsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.benzinga.v1)['analyst-insights']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.benzinga.v1)['analyst-insights']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.benzinga.v1)['analyst-insights']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.benzinga.v1)['analyst-insights']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBenzingaV1AnalystInsightsQueryKey>
  >({
    queryKey: getBenzingaV1AnalystInsightsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.benzinga.v1['analyst-insights'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBenzingaV1AnalystInsights<
  TData = Extract<
    Awaited<ReturnType<(typeof client.benzinga.v1)['analyst-insights']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.benzinga.v1)['analyst-insights']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.benzinga.v1)['analyst-insights']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBenzingaV1AnalystInsightsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.benzinga.v1)['analyst-insights']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBenzingaV1AnalystInsightsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBenzingaV1AnalystInsights<
  TData = Extract<
    Awaited<ReturnType<(typeof client.benzinga.v1)['analyst-insights']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.benzinga.v1)['analyst-insights']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.benzinga.v1)['analyst-insights']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBenzingaV1AnalystInsightsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.benzinga.v1)['analyst-insights']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBenzingaV1AnalystInsightsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBenzingaV1AnalystsQueryKey(
  options?: Parameters<typeof client.benzinga.v1.analysts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['benzinga', '/benzinga/v1/analysts', keyArgs] as const
}

export function getBenzingaV1AnalystsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.benzinga.v1.analysts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.benzinga.v1.analysts.get>>['error'], null>,
>(options?: Parameters<typeof client.benzinga.v1.analysts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.benzinga.v1.analysts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBenzingaV1AnalystsQueryKey>
  >({
    queryKey: getBenzingaV1AnalystsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.benzinga.v1.analysts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBenzingaV1Analysts<
  TData = Extract<
    Awaited<ReturnType<typeof client.benzinga.v1.analysts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.benzinga.v1.analysts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.benzinga.v1.analysts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBenzingaV1AnalystsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.benzinga.v1.analysts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBenzingaV1AnalystsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBenzingaV1Analysts<
  TData = Extract<
    Awaited<ReturnType<typeof client.benzinga.v1.analysts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.benzinga.v1.analysts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.benzinga.v1.analysts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBenzingaV1AnalystsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.benzinga.v1.analysts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBenzingaV1AnalystsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBenzingaV1BullsBearsSayQueryKey(
  options?: Parameters<(typeof client.benzinga.v1)['bulls-bears-say']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['benzinga', '/benzinga/v1/bulls-bears-say', keyArgs] as const
}

export function getBenzingaV1BullsBearsSayQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.benzinga.v1)['bulls-bears-say']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.benzinga.v1)['bulls-bears-say']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.benzinga.v1)['bulls-bears-say']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.benzinga.v1)['bulls-bears-say']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBenzingaV1BullsBearsSayQueryKey>
  >({
    queryKey: getBenzingaV1BullsBearsSayQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.benzinga.v1['bulls-bears-say'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBenzingaV1BullsBearsSay<
  TData = Extract<
    Awaited<ReturnType<(typeof client.benzinga.v1)['bulls-bears-say']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.benzinga.v1)['bulls-bears-say']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.benzinga.v1)['bulls-bears-say']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBenzingaV1BullsBearsSayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.benzinga.v1)['bulls-bears-say']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBenzingaV1BullsBearsSayQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBenzingaV1BullsBearsSay<
  TData = Extract<
    Awaited<ReturnType<(typeof client.benzinga.v1)['bulls-bears-say']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.benzinga.v1)['bulls-bears-say']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.benzinga.v1)['bulls-bears-say']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBenzingaV1BullsBearsSayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.benzinga.v1)['bulls-bears-say']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBenzingaV1BullsBearsSayQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBenzingaV1ConsensusRatingsTickerQueryKey(
  params: Parameters<(typeof client.benzinga.v1)['consensus-ratings']>[0],
  options?: Parameters<ReturnType<(typeof client.benzinga.v1)['consensus-ratings']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['benzinga', '/benzinga/v1/consensus-ratings/{ticker}', params, keyArgs] as const
}

export function getBenzingaV1ConsensusRatingsTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.benzinga.v1)['consensus-ratings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.benzinga.v1)['consensus-ratings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.benzinga.v1)['consensus-ratings']>[0],
  options?: Parameters<ReturnType<(typeof client.benzinga.v1)['consensus-ratings']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.benzinga.v1)['consensus-ratings']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBenzingaV1ConsensusRatingsTickerQueryKey>
  >({
    queryKey: getBenzingaV1ConsensusRatingsTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.benzinga.v1['consensus-ratings'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBenzingaV1ConsensusRatingsTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.benzinga.v1)['consensus-ratings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.benzinga.v1)['consensus-ratings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.benzinga.v1)['consensus-ratings']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.benzinga.v1)['consensus-ratings']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBenzingaV1ConsensusRatingsTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.benzinga.v1)['consensus-ratings']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBenzingaV1ConsensusRatingsTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBenzingaV1ConsensusRatingsTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.benzinga.v1)['consensus-ratings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.benzinga.v1)['consensus-ratings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.benzinga.v1)['consensus-ratings']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.benzinga.v1)['consensus-ratings']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBenzingaV1ConsensusRatingsTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.benzinga.v1)['consensus-ratings']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBenzingaV1ConsensusRatingsTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBenzingaV1EarningsQueryKey(
  options?: Parameters<typeof client.benzinga.v1.earnings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['benzinga', '/benzinga/v1/earnings', keyArgs] as const
}

export function getBenzingaV1EarningsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.benzinga.v1.earnings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.benzinga.v1.earnings.get>>['error'], null>,
>(options?: Parameters<typeof client.benzinga.v1.earnings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.benzinga.v1.earnings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBenzingaV1EarningsQueryKey>
  >({
    queryKey: getBenzingaV1EarningsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.benzinga.v1.earnings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBenzingaV1Earnings<
  TData = Extract<
    Awaited<ReturnType<typeof client.benzinga.v1.earnings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.benzinga.v1.earnings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.benzinga.v1.earnings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBenzingaV1EarningsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.benzinga.v1.earnings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBenzingaV1EarningsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBenzingaV1Earnings<
  TData = Extract<
    Awaited<ReturnType<typeof client.benzinga.v1.earnings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.benzinga.v1.earnings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.benzinga.v1.earnings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBenzingaV1EarningsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.benzinga.v1.earnings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBenzingaV1EarningsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBenzingaV1FirmsQueryKey(
  options?: Parameters<typeof client.benzinga.v1.firms.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['benzinga', '/benzinga/v1/firms', keyArgs] as const
}

export function getBenzingaV1FirmsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.benzinga.v1.firms.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.benzinga.v1.firms.get>>['error'], null>,
>(options?: Parameters<typeof client.benzinga.v1.firms.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.benzinga.v1.firms.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBenzingaV1FirmsQueryKey>
  >({
    queryKey: getBenzingaV1FirmsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.benzinga.v1.firms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBenzingaV1Firms<
  TData = Extract<
    Awaited<ReturnType<typeof client.benzinga.v1.firms.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.benzinga.v1.firms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.benzinga.v1.firms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBenzingaV1FirmsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.benzinga.v1.firms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBenzingaV1FirmsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBenzingaV1Firms<
  TData = Extract<
    Awaited<ReturnType<typeof client.benzinga.v1.firms.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.benzinga.v1.firms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.benzinga.v1.firms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBenzingaV1FirmsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.benzinga.v1.firms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBenzingaV1FirmsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBenzingaV1GuidanceQueryKey(
  options?: Parameters<typeof client.benzinga.v1.guidance.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['benzinga', '/benzinga/v1/guidance', keyArgs] as const
}

export function getBenzingaV1GuidanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.benzinga.v1.guidance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.benzinga.v1.guidance.get>>['error'], null>,
>(options?: Parameters<typeof client.benzinga.v1.guidance.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.benzinga.v1.guidance.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBenzingaV1GuidanceQueryKey>
  >({
    queryKey: getBenzingaV1GuidanceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.benzinga.v1.guidance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBenzingaV1Guidance<
  TData = Extract<
    Awaited<ReturnType<typeof client.benzinga.v1.guidance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.benzinga.v1.guidance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.benzinga.v1.guidance.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBenzingaV1GuidanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.benzinga.v1.guidance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBenzingaV1GuidanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBenzingaV1Guidance<
  TData = Extract<
    Awaited<ReturnType<typeof client.benzinga.v1.guidance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.benzinga.v1.guidance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.benzinga.v1.guidance.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBenzingaV1GuidanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.benzinga.v1.guidance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBenzingaV1GuidanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBenzingaV1RatingsQueryKey(
  options?: Parameters<typeof client.benzinga.v1.ratings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['benzinga', '/benzinga/v1/ratings', keyArgs] as const
}

export function getBenzingaV1RatingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.benzinga.v1.ratings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.benzinga.v1.ratings.get>>['error'], null>,
>(options?: Parameters<typeof client.benzinga.v1.ratings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.benzinga.v1.ratings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBenzingaV1RatingsQueryKey>
  >({
    queryKey: getBenzingaV1RatingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.benzinga.v1.ratings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBenzingaV1Ratings<
  TData = Extract<
    Awaited<ReturnType<typeof client.benzinga.v1.ratings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.benzinga.v1.ratings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.benzinga.v1.ratings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBenzingaV1RatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.benzinga.v1.ratings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBenzingaV1RatingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBenzingaV1Ratings<
  TData = Extract<
    Awaited<ReturnType<typeof client.benzinga.v1.ratings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.benzinga.v1.ratings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.benzinga.v1.ratings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBenzingaV1RatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.benzinga.v1.ratings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBenzingaV1RatingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBenzingaV2NewsQueryKey(
  options?: Parameters<typeof client.benzinga.v2.news.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['benzinga', '/benzinga/v2/news', keyArgs] as const
}

export function getBenzingaV2NewsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.benzinga.v2.news.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.benzinga.v2.news.get>>['error'], null>,
>(options?: Parameters<typeof client.benzinga.v2.news.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.benzinga.v2.news.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBenzingaV2NewsQueryKey>
  >({
    queryKey: getBenzingaV2NewsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.benzinga.v2.news.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBenzingaV2News<
  TData = Extract<Awaited<ReturnType<typeof client.benzinga.v2.news.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.benzinga.v2.news.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.benzinga.v2.news.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBenzingaV2NewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.benzinga.v2.news.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBenzingaV2NewsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBenzingaV2News<
  TData = Extract<Awaited<ReturnType<typeof client.benzinga.v2.news.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.benzinga.v2.news.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.benzinga.v2.news.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBenzingaV2NewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.benzinga.v2.news.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBenzingaV2NewsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConsumerSpendingEuV1MerchantAggregatesQueryKey(
  options?: Parameters<
    (typeof client)['consumer-spending']['eu']['v1']['merchant-aggregates']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer-spending', '/consumer-spending/eu/v1/merchant-aggregates', keyArgs] as const
}

export function getConsumerSpendingEuV1MerchantAggregatesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['consumer-spending']['eu']['v1']['merchant-aggregates']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['consumer-spending']['eu']['v1']['merchant-aggregates']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client)['consumer-spending']['eu']['v1']['merchant-aggregates']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['consumer-spending']['eu']['v1']['merchant-aggregates']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerSpendingEuV1MerchantAggregatesQueryKey>
  >({
    queryKey: getConsumerSpendingEuV1MerchantAggregatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['consumer-spending'].eu.v1['merchant-aggregates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerSpendingEuV1MerchantAggregates<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['consumer-spending']['eu']['v1']['merchant-aggregates']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['consumer-spending']['eu']['v1']['merchant-aggregates']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['consumer-spending']['eu']['v1']['merchant-aggregates']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerSpendingEuV1MerchantAggregatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['consumer-spending']['eu']['v1']['merchant-aggregates']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConsumerSpendingEuV1MerchantAggregatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConsumerSpendingEuV1MerchantAggregates<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['consumer-spending']['eu']['v1']['merchant-aggregates']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['consumer-spending']['eu']['v1']['merchant-aggregates']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['consumer-spending']['eu']['v1']['merchant-aggregates']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerSpendingEuV1MerchantAggregatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['consumer-spending']['eu']['v1']['merchant-aggregates']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConsumerSpendingEuV1MerchantAggregatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConsumerSpendingEuV1MerchantHierarchyQueryKey(
  options?: Parameters<
    (typeof client)['consumer-spending']['eu']['v1']['merchant-hierarchy']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer-spending', '/consumer-spending/eu/v1/merchant-hierarchy', keyArgs] as const
}

export function getConsumerSpendingEuV1MerchantHierarchyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['consumer-spending']['eu']['v1']['merchant-hierarchy']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['consumer-spending']['eu']['v1']['merchant-hierarchy']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client)['consumer-spending']['eu']['v1']['merchant-hierarchy']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['consumer-spending']['eu']['v1']['merchant-hierarchy']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumerSpendingEuV1MerchantHierarchyQueryKey>
  >({
    queryKey: getConsumerSpendingEuV1MerchantHierarchyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['consumer-spending'].eu.v1['merchant-hierarchy'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConsumerSpendingEuV1MerchantHierarchy<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['consumer-spending']['eu']['v1']['merchant-hierarchy']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['consumer-spending']['eu']['v1']['merchant-hierarchy']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['consumer-spending']['eu']['v1']['merchant-hierarchy']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerSpendingEuV1MerchantHierarchyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['consumer-spending']['eu']['v1']['merchant-hierarchy']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConsumerSpendingEuV1MerchantHierarchyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConsumerSpendingEuV1MerchantHierarchy<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['consumer-spending']['eu']['v1']['merchant-hierarchy']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['consumer-spending']['eu']['v1']['merchant-hierarchy']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['consumer-spending']['eu']['v1']['merchant-hierarchy']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConsumerSpendingEuV1MerchantHierarchyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['consumer-spending']['eu']['v1']['merchant-hierarchy']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConsumerSpendingEuV1MerchantHierarchyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCryptoV1ExchangesQueryKey(
  options?: Parameters<typeof client.crypto.v1.exchanges.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crypto', '/crypto/v1/exchanges', keyArgs] as const
}

export function getCryptoV1ExchangesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.crypto.v1.exchanges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crypto.v1.exchanges.get>>['error'], null>,
>(options?: Parameters<typeof client.crypto.v1.exchanges.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.crypto.v1.exchanges.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCryptoV1ExchangesQueryKey>
  >({
    queryKey: getCryptoV1ExchangesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crypto.v1.exchanges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCryptoV1Exchanges<
  TData = Extract<
    Awaited<ReturnType<typeof client.crypto.v1.exchanges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crypto.v1.exchanges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.crypto.v1.exchanges.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCryptoV1ExchangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crypto.v1.exchanges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCryptoV1ExchangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCryptoV1Exchanges<
  TData = Extract<
    Awaited<ReturnType<typeof client.crypto.v1.exchanges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crypto.v1.exchanges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.crypto.v1.exchanges.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCryptoV1ExchangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crypto.v1.exchanges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCryptoV1ExchangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEtfGlobalV1AnalyticsQueryKey(
  options?: Parameters<(typeof client)['etf-global']['v1']['analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['etf-global', '/etf-global/v1/analytics', keyArgs] as const
}

export function getEtfGlobalV1AnalyticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['analytics']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['etf-global']['v1']['analytics']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['etf-global']['v1']['analytics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEtfGlobalV1AnalyticsQueryKey>
  >({
    queryKey: getEtfGlobalV1AnalyticsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['etf-global'].v1.analytics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEtfGlobalV1Analytics<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['analytics']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['etf-global']['v1']['analytics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEtfGlobalV1AnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['etf-global']['v1']['analytics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEtfGlobalV1AnalyticsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEtfGlobalV1Analytics<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['analytics']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['etf-global']['v1']['analytics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEtfGlobalV1AnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['etf-global']['v1']['analytics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEtfGlobalV1AnalyticsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEtfGlobalV1ConstituentsQueryKey(
  options?: Parameters<(typeof client)['etf-global']['v1']['constituents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['etf-global', '/etf-global/v1/constituents', keyArgs] as const
}

export function getEtfGlobalV1ConstituentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['constituents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['constituents']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['etf-global']['v1']['constituents']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['etf-global']['v1']['constituents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEtfGlobalV1ConstituentsQueryKey>
  >({
    queryKey: getEtfGlobalV1ConstituentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['etf-global'].v1.constituents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEtfGlobalV1Constituents<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['constituents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['constituents']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['etf-global']['v1']['constituents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEtfGlobalV1ConstituentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['etf-global']['v1']['constituents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEtfGlobalV1ConstituentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEtfGlobalV1Constituents<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['constituents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['constituents']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['etf-global']['v1']['constituents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEtfGlobalV1ConstituentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['etf-global']['v1']['constituents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEtfGlobalV1ConstituentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEtfGlobalV1FundFlowsQueryKey(
  options?: Parameters<(typeof client)['etf-global']['v1']['fund-flows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['etf-global', '/etf-global/v1/fund-flows', keyArgs] as const
}

export function getEtfGlobalV1FundFlowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['fund-flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['fund-flows']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['etf-global']['v1']['fund-flows']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['etf-global']['v1']['fund-flows']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEtfGlobalV1FundFlowsQueryKey>
  >({
    queryKey: getEtfGlobalV1FundFlowsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['etf-global'].v1['fund-flows'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEtfGlobalV1FundFlows<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['fund-flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['fund-flows']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['etf-global']['v1']['fund-flows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEtfGlobalV1FundFlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['etf-global']['v1']['fund-flows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEtfGlobalV1FundFlowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEtfGlobalV1FundFlows<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['fund-flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['fund-flows']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['etf-global']['v1']['fund-flows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEtfGlobalV1FundFlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['etf-global']['v1']['fund-flows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEtfGlobalV1FundFlowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEtfGlobalV1ProfilesQueryKey(
  options?: Parameters<(typeof client)['etf-global']['v1']['profiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['etf-global', '/etf-global/v1/profiles', keyArgs] as const
}

export function getEtfGlobalV1ProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['profiles']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['etf-global']['v1']['profiles']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['etf-global']['v1']['profiles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEtfGlobalV1ProfilesQueryKey>
  >({
    queryKey: getEtfGlobalV1ProfilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['etf-global'].v1.profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEtfGlobalV1Profiles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['profiles']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['etf-global']['v1']['profiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEtfGlobalV1ProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['etf-global']['v1']['profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEtfGlobalV1ProfilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEtfGlobalV1Profiles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['profiles']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['etf-global']['v1']['profiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEtfGlobalV1ProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['etf-global']['v1']['profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEtfGlobalV1ProfilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEtfGlobalV1TaxonomiesQueryKey(
  options?: Parameters<(typeof client)['etf-global']['v1']['taxonomies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['etf-global', '/etf-global/v1/taxonomies', keyArgs] as const
}

export function getEtfGlobalV1TaxonomiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['taxonomies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['taxonomies']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['etf-global']['v1']['taxonomies']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['etf-global']['v1']['taxonomies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEtfGlobalV1TaxonomiesQueryKey>
  >({
    queryKey: getEtfGlobalV1TaxonomiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['etf-global'].v1.taxonomies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEtfGlobalV1Taxonomies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['taxonomies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['taxonomies']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['etf-global']['v1']['taxonomies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEtfGlobalV1TaxonomiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['etf-global']['v1']['taxonomies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEtfGlobalV1TaxonomiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEtfGlobalV1Taxonomies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['taxonomies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['etf-global']['v1']['taxonomies']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['etf-global']['v1']['taxonomies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEtfGlobalV1TaxonomiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['etf-global']['v1']['taxonomies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEtfGlobalV1TaxonomiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFedV1FundingConditionsQueryKey(
  options?: Parameters<(typeof client.fed.v1)['funding-conditions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fed', '/fed/v1/funding-conditions', keyArgs] as const
}

export function getFedV1FundingConditionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.fed.v1)['funding-conditions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.fed.v1)['funding-conditions']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.fed.v1)['funding-conditions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.fed.v1)['funding-conditions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFedV1FundingConditionsQueryKey>
  >({
    queryKey: getFedV1FundingConditionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fed.v1['funding-conditions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFedV1FundingConditions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.fed.v1)['funding-conditions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.fed.v1)['funding-conditions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.fed.v1)['funding-conditions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFedV1FundingConditionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.fed.v1)['funding-conditions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFedV1FundingConditionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFedV1FundingConditions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.fed.v1)['funding-conditions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.fed.v1)['funding-conditions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.fed.v1)['funding-conditions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFedV1FundingConditionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.fed.v1)['funding-conditions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFedV1FundingConditionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFedV1InflationQueryKey(
  options?: Parameters<typeof client.fed.v1.inflation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fed', '/fed/v1/inflation', keyArgs] as const
}

export function getFedV1InflationQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.fed.v1.inflation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fed.v1.inflation.get>>['error'], null>,
>(options?: Parameters<typeof client.fed.v1.inflation.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.fed.v1.inflation.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFedV1InflationQueryKey>
  >({
    queryKey: getFedV1InflationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fed.v1.inflation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFedV1Inflation<
  TData = Extract<Awaited<ReturnType<typeof client.fed.v1.inflation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fed.v1.inflation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.fed.v1.inflation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFedV1InflationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fed.v1.inflation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFedV1InflationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFedV1Inflation<
  TData = Extract<Awaited<ReturnType<typeof client.fed.v1.inflation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fed.v1.inflation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.fed.v1.inflation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFedV1InflationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fed.v1.inflation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFedV1InflationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFedV1InflationExpectationsQueryKey(
  options?: Parameters<(typeof client.fed.v1)['inflation-expectations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fed', '/fed/v1/inflation-expectations', keyArgs] as const
}

export function getFedV1InflationExpectationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.fed.v1)['inflation-expectations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.fed.v1)['inflation-expectations']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.fed.v1)['inflation-expectations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.fed.v1)['inflation-expectations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFedV1InflationExpectationsQueryKey>
  >({
    queryKey: getFedV1InflationExpectationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fed.v1['inflation-expectations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFedV1InflationExpectations<
  TData = Extract<
    Awaited<ReturnType<(typeof client.fed.v1)['inflation-expectations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.fed.v1)['inflation-expectations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.fed.v1)['inflation-expectations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFedV1InflationExpectationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.fed.v1)['inflation-expectations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFedV1InflationExpectationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFedV1InflationExpectations<
  TData = Extract<
    Awaited<ReturnType<(typeof client.fed.v1)['inflation-expectations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.fed.v1)['inflation-expectations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.fed.v1)['inflation-expectations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFedV1InflationExpectationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.fed.v1)['inflation-expectations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFedV1InflationExpectationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFedV1LaborMarketQueryKey(
  options?: Parameters<(typeof client.fed.v1)['labor-market']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fed', '/fed/v1/labor-market', keyArgs] as const
}

export function getFedV1LaborMarketQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.fed.v1)['labor-market']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.fed.v1)['labor-market']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.fed.v1)['labor-market']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.fed.v1)['labor-market']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFedV1LaborMarketQueryKey>
  >({
    queryKey: getFedV1LaborMarketQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fed.v1['labor-market'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFedV1LaborMarket<
  TData = Extract<
    Awaited<ReturnType<(typeof client.fed.v1)['labor-market']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.fed.v1)['labor-market']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.fed.v1)['labor-market']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFedV1LaborMarketQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.fed.v1)['labor-market']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFedV1LaborMarketQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFedV1LaborMarket<
  TData = Extract<
    Awaited<ReturnType<(typeof client.fed.v1)['labor-market']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.fed.v1)['labor-market']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.fed.v1)['labor-market']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFedV1LaborMarketQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.fed.v1)['labor-market']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFedV1LaborMarketQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFedV1TreasuryYieldsQueryKey(
  options?: Parameters<(typeof client.fed.v1)['treasury-yields']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fed', '/fed/v1/treasury-yields', keyArgs] as const
}

export function getFedV1TreasuryYieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.fed.v1)['treasury-yields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.fed.v1)['treasury-yields']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.fed.v1)['treasury-yields']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.fed.v1)['treasury-yields']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFedV1TreasuryYieldsQueryKey>
  >({
    queryKey: getFedV1TreasuryYieldsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fed.v1['treasury-yields'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFedV1TreasuryYields<
  TData = Extract<
    Awaited<ReturnType<(typeof client.fed.v1)['treasury-yields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.fed.v1)['treasury-yields']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.fed.v1)['treasury-yields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFedV1TreasuryYieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.fed.v1)['treasury-yields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFedV1TreasuryYieldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFedV1TreasuryYields<
  TData = Extract<
    Awaited<ReturnType<(typeof client.fed.v1)['treasury-yields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.fed.v1)['treasury-yields']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.fed.v1)['treasury-yields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFedV1TreasuryYieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.fed.v1)['treasury-yields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFedV1TreasuryYieldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getForexV1ExchangesQueryKey(
  options?: Parameters<typeof client.forex.v1.exchanges.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['forex', '/forex/v1/exchanges', keyArgs] as const
}

export function getForexV1ExchangesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.forex.v1.exchanges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.forex.v1.exchanges.get>>['error'], null>,
>(options?: Parameters<typeof client.forex.v1.exchanges.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.forex.v1.exchanges.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getForexV1ExchangesQueryKey>
  >({
    queryKey: getForexV1ExchangesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.forex.v1.exchanges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useForexV1Exchanges<
  TData = Extract<
    Awaited<ReturnType<typeof client.forex.v1.exchanges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.forex.v1.exchanges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.forex.v1.exchanges.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getForexV1ExchangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.forex.v1.exchanges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getForexV1ExchangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseForexV1Exchanges<
  TData = Extract<
    Awaited<ReturnType<typeof client.forex.v1.exchanges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.forex.v1.exchanges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.forex.v1.exchanges.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getForexV1ExchangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.forex.v1.exchanges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getForexV1ExchangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFuturesV1AggsTickerQueryKey(
  params: Parameters<typeof client.futures.v1.aggs>[0],
  options?: Parameters<ReturnType<typeof client.futures.v1.aggs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['futures', '/futures/v1/aggs/{ticker}', params, keyArgs] as const
}

export function getFuturesV1AggsTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.futures.v1.aggs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.futures.v1.aggs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.futures.v1.aggs>[0],
  options?: Parameters<ReturnType<typeof client.futures.v1.aggs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.futures.v1.aggs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFuturesV1AggsTickerQueryKey>
  >({
    queryKey: getFuturesV1AggsTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.futures.v1
        .aggs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFuturesV1AggsTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.futures.v1.aggs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.futures.v1.aggs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.futures.v1.aggs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.futures.v1.aggs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFuturesV1AggsTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.futures.v1.aggs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFuturesV1AggsTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFuturesV1AggsTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.futures.v1.aggs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.futures.v1.aggs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.futures.v1.aggs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.futures.v1.aggs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFuturesV1AggsTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.futures.v1.aggs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFuturesV1AggsTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFuturesV1ContractsQueryKey(
  options?: Parameters<typeof client.futures.v1.contracts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['futures', '/futures/v1/contracts', keyArgs] as const
}

export function getFuturesV1ContractsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.futures.v1.contracts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.futures.v1.contracts.get>>['error'], null>,
>(options?: Parameters<typeof client.futures.v1.contracts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.futures.v1.contracts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFuturesV1ContractsQueryKey>
  >({
    queryKey: getFuturesV1ContractsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.futures.v1.contracts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFuturesV1Contracts<
  TData = Extract<
    Awaited<ReturnType<typeof client.futures.v1.contracts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.futures.v1.contracts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.futures.v1.contracts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFuturesV1ContractsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.futures.v1.contracts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFuturesV1ContractsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFuturesV1Contracts<
  TData = Extract<
    Awaited<ReturnType<typeof client.futures.v1.contracts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.futures.v1.contracts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.futures.v1.contracts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFuturesV1ContractsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.futures.v1.contracts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFuturesV1ContractsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFuturesV1ExchangesQueryKey(
  options?: Parameters<typeof client.futures.v1.exchanges.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['futures', '/futures/v1/exchanges', keyArgs] as const
}

export function getFuturesV1ExchangesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.futures.v1.exchanges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.futures.v1.exchanges.get>>['error'], null>,
>(options?: Parameters<typeof client.futures.v1.exchanges.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.futures.v1.exchanges.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFuturesV1ExchangesQueryKey>
  >({
    queryKey: getFuturesV1ExchangesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.futures.v1.exchanges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFuturesV1Exchanges<
  TData = Extract<
    Awaited<ReturnType<typeof client.futures.v1.exchanges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.futures.v1.exchanges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.futures.v1.exchanges.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFuturesV1ExchangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.futures.v1.exchanges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFuturesV1ExchangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFuturesV1Exchanges<
  TData = Extract<
    Awaited<ReturnType<typeof client.futures.v1.exchanges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.futures.v1.exchanges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.futures.v1.exchanges.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFuturesV1ExchangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.futures.v1.exchanges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFuturesV1ExchangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFuturesV1MarketStatusQueryKey(
  options?: Parameters<(typeof client.futures.v1)['market-status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['futures', '/futures/v1/market-status', keyArgs] as const
}

export function getFuturesV1MarketStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.futures.v1)['market-status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.futures.v1)['market-status']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.futures.v1)['market-status']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.futures.v1)['market-status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFuturesV1MarketStatusQueryKey>
  >({
    queryKey: getFuturesV1MarketStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.futures.v1['market-status'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFuturesV1MarketStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client.futures.v1)['market-status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.futures.v1)['market-status']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.futures.v1)['market-status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFuturesV1MarketStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.futures.v1)['market-status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFuturesV1MarketStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFuturesV1MarketStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client.futures.v1)['market-status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.futures.v1)['market-status']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.futures.v1)['market-status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFuturesV1MarketStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.futures.v1)['market-status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFuturesV1MarketStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFuturesV1ProductsQueryKey(
  options?: Parameters<typeof client.futures.v1.products.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['futures', '/futures/v1/products', keyArgs] as const
}

export function getFuturesV1ProductsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.futures.v1.products.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.futures.v1.products.get>>['error'], null>,
>(options?: Parameters<typeof client.futures.v1.products.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.futures.v1.products.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFuturesV1ProductsQueryKey>
  >({
    queryKey: getFuturesV1ProductsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.futures.v1.products.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFuturesV1Products<
  TData = Extract<
    Awaited<ReturnType<typeof client.futures.v1.products.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.futures.v1.products.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.futures.v1.products.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFuturesV1ProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.futures.v1.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFuturesV1ProductsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFuturesV1Products<
  TData = Extract<
    Awaited<ReturnType<typeof client.futures.v1.products.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.futures.v1.products.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.futures.v1.products.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFuturesV1ProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.futures.v1.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFuturesV1ProductsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFuturesV1QuotesTickerQueryKey(
  params: Parameters<typeof client.futures.v1.quotes>[0],
  options?: Parameters<ReturnType<typeof client.futures.v1.quotes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['futures', '/futures/v1/quotes/{ticker}', params, keyArgs] as const
}

export function getFuturesV1QuotesTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.futures.v1.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.futures.v1.quotes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.futures.v1.quotes>[0],
  options?: Parameters<ReturnType<typeof client.futures.v1.quotes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.futures.v1.quotes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFuturesV1QuotesTickerQueryKey>
  >({
    queryKey: getFuturesV1QuotesTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.futures.v1
        .quotes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFuturesV1QuotesTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.futures.v1.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.futures.v1.quotes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.futures.v1.quotes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.futures.v1.quotes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFuturesV1QuotesTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.futures.v1.quotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFuturesV1QuotesTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFuturesV1QuotesTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.futures.v1.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.futures.v1.quotes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.futures.v1.quotes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.futures.v1.quotes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFuturesV1QuotesTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.futures.v1.quotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFuturesV1QuotesTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFuturesV1SchedulesQueryKey(
  options?: Parameters<typeof client.futures.v1.schedules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['futures', '/futures/v1/schedules', keyArgs] as const
}

export function getFuturesV1SchedulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.futures.v1.schedules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.futures.v1.schedules.get>>['error'], null>,
>(options?: Parameters<typeof client.futures.v1.schedules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.futures.v1.schedules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFuturesV1SchedulesQueryKey>
  >({
    queryKey: getFuturesV1SchedulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.futures.v1.schedules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFuturesV1Schedules<
  TData = Extract<
    Awaited<ReturnType<typeof client.futures.v1.schedules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.futures.v1.schedules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.futures.v1.schedules.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFuturesV1SchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.futures.v1.schedules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFuturesV1SchedulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFuturesV1Schedules<
  TData = Extract<
    Awaited<ReturnType<typeof client.futures.v1.schedules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.futures.v1.schedules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.futures.v1.schedules.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFuturesV1SchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.futures.v1.schedules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFuturesV1SchedulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFuturesV1SnapshotQueryKey(
  options?: Parameters<typeof client.futures.v1.snapshot.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['futures', '/futures/v1/snapshot', keyArgs] as const
}

export function getFuturesV1SnapshotQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.futures.v1.snapshot.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.futures.v1.snapshot.get>>['error'], null>,
>(options?: Parameters<typeof client.futures.v1.snapshot.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.futures.v1.snapshot.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFuturesV1SnapshotQueryKey>
  >({
    queryKey: getFuturesV1SnapshotQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.futures.v1.snapshot.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFuturesV1Snapshot<
  TData = Extract<
    Awaited<ReturnType<typeof client.futures.v1.snapshot.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.futures.v1.snapshot.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.futures.v1.snapshot.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFuturesV1SnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.futures.v1.snapshot.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFuturesV1SnapshotQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFuturesV1Snapshot<
  TData = Extract<
    Awaited<ReturnType<typeof client.futures.v1.snapshot.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.futures.v1.snapshot.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.futures.v1.snapshot.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFuturesV1SnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.futures.v1.snapshot.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFuturesV1SnapshotQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFuturesV1TradesTickerQueryKey(
  params: Parameters<typeof client.futures.v1.trades>[0],
  options?: Parameters<ReturnType<typeof client.futures.v1.trades>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['futures', '/futures/v1/trades/{ticker}', params, keyArgs] as const
}

export function getFuturesV1TradesTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.futures.v1.trades>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.futures.v1.trades>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.futures.v1.trades>[0],
  options?: Parameters<ReturnType<typeof client.futures.v1.trades>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.futures.v1.trades>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFuturesV1TradesTickerQueryKey>
  >({
    queryKey: getFuturesV1TradesTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.futures.v1
        .trades(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFuturesV1TradesTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.futures.v1.trades>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.futures.v1.trades>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.futures.v1.trades>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.futures.v1.trades>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFuturesV1TradesTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.futures.v1.trades>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFuturesV1TradesTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFuturesV1TradesTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.futures.v1.trades>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.futures.v1.trades>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.futures.v1.trades>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.futures.v1.trades>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFuturesV1TradesTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.futures.v1.trades>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFuturesV1TradesTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOptionsV1AdminMessagesQueryKey(
  options?: Parameters<(typeof client.options.v1)['admin-messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['options', '/options/v1/admin-messages', keyArgs] as const
}

export function getOptionsV1AdminMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.options.v1)['admin-messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.options.v1)['admin-messages']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.options.v1)['admin-messages']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.options.v1)['admin-messages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOptionsV1AdminMessagesQueryKey>
  >({
    queryKey: getOptionsV1AdminMessagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.options.v1['admin-messages'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOptionsV1AdminMessages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.options.v1)['admin-messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.options.v1)['admin-messages']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.options.v1)['admin-messages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOptionsV1AdminMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.options.v1)['admin-messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOptionsV1AdminMessagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOptionsV1AdminMessages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.options.v1)['admin-messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.options.v1)['admin-messages']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.options.v1)['admin-messages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOptionsV1AdminMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.options.v1)['admin-messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOptionsV1AdminMessagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOptionsV1AnalyticsQueryKey(
  options?: Parameters<typeof client.options.v1.analytics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['options', '/options/v1/analytics', keyArgs] as const
}

export function getOptionsV1AnalyticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.options.v1.analytics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.options.v1.analytics.get>>['error'], null>,
>(options?: Parameters<typeof client.options.v1.analytics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.options.v1.analytics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOptionsV1AnalyticsQueryKey>
  >({
    queryKey: getOptionsV1AnalyticsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.options.v1.analytics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOptionsV1Analytics<
  TData = Extract<
    Awaited<ReturnType<typeof client.options.v1.analytics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.options.v1.analytics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.options.v1.analytics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOptionsV1AnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.options.v1.analytics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOptionsV1AnalyticsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOptionsV1Analytics<
  TData = Extract<
    Awaited<ReturnType<typeof client.options.v1.analytics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.options.v1.analytics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.options.v1.analytics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOptionsV1AnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.options.v1.analytics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOptionsV1AnalyticsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOptionsV1AnalyticsExpirationQueryKey(
  options?: Parameters<typeof client.options.v1.analytics.expiration.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['options', '/options/v1/analytics/expiration', keyArgs] as const
}

export function getOptionsV1AnalyticsExpirationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.options.v1.analytics.expiration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.options.v1.analytics.expiration.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.options.v1.analytics.expiration.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.options.v1.analytics.expiration.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOptionsV1AnalyticsExpirationQueryKey>
  >({
    queryKey: getOptionsV1AnalyticsExpirationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.options.v1.analytics.expiration.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOptionsV1AnalyticsExpiration<
  TData = Extract<
    Awaited<ReturnType<typeof client.options.v1.analytics.expiration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.options.v1.analytics.expiration.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.options.v1.analytics.expiration.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOptionsV1AnalyticsExpirationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.options.v1.analytics.expiration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOptionsV1AnalyticsExpirationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOptionsV1AnalyticsExpiration<
  TData = Extract<
    Awaited<ReturnType<typeof client.options.v1.analytics.expiration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.options.v1.analytics.expiration.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.options.v1.analytics.expiration.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOptionsV1AnalyticsExpirationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.options.v1.analytics.expiration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOptionsV1AnalyticsExpirationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOptionsV1AnalyticsStrikeQueryKey(
  options?: Parameters<typeof client.options.v1.analytics.strike.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['options', '/options/v1/analytics/strike', keyArgs] as const
}

export function getOptionsV1AnalyticsStrikeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.options.v1.analytics.strike.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.options.v1.analytics.strike.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.options.v1.analytics.strike.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.options.v1.analytics.strike.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOptionsV1AnalyticsStrikeQueryKey>
  >({
    queryKey: getOptionsV1AnalyticsStrikeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.options.v1.analytics.strike.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOptionsV1AnalyticsStrike<
  TData = Extract<
    Awaited<ReturnType<typeof client.options.v1.analytics.strike.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.options.v1.analytics.strike.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.options.v1.analytics.strike.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOptionsV1AnalyticsStrikeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.options.v1.analytics.strike.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOptionsV1AnalyticsStrikeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOptionsV1AnalyticsStrike<
  TData = Extract<
    Awaited<ReturnType<typeof client.options.v1.analytics.strike.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.options.v1.analytics.strike.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.options.v1.analytics.strike.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOptionsV1AnalyticsStrikeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.options.v1.analytics.strike.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOptionsV1AnalyticsStrikeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOptionsV1AnalyticsUnderlyingQueryKey(
  options?: Parameters<typeof client.options.v1.analytics.underlying.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['options', '/options/v1/analytics/underlying', keyArgs] as const
}

export function getOptionsV1AnalyticsUnderlyingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.options.v1.analytics.underlying.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.options.v1.analytics.underlying.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.options.v1.analytics.underlying.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.options.v1.analytics.underlying.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOptionsV1AnalyticsUnderlyingQueryKey>
  >({
    queryKey: getOptionsV1AnalyticsUnderlyingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.options.v1.analytics.underlying.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOptionsV1AnalyticsUnderlying<
  TData = Extract<
    Awaited<ReturnType<typeof client.options.v1.analytics.underlying.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.options.v1.analytics.underlying.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.options.v1.analytics.underlying.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOptionsV1AnalyticsUnderlyingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.options.v1.analytics.underlying.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOptionsV1AnalyticsUnderlyingQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOptionsV1AnalyticsUnderlying<
  TData = Extract<
    Awaited<ReturnType<typeof client.options.v1.analytics.underlying.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.options.v1.analytics.underlying.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.options.v1.analytics.underlying.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOptionsV1AnalyticsUnderlyingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.options.v1.analytics.underlying.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOptionsV1AnalyticsUnderlyingQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOptionsV1ExchangesQueryKey(
  options?: Parameters<typeof client.options.v1.exchanges.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['options', '/options/v1/exchanges', keyArgs] as const
}

export function getOptionsV1ExchangesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.options.v1.exchanges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.options.v1.exchanges.get>>['error'], null>,
>(options?: Parameters<typeof client.options.v1.exchanges.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.options.v1.exchanges.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOptionsV1ExchangesQueryKey>
  >({
    queryKey: getOptionsV1ExchangesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.options.v1.exchanges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOptionsV1Exchanges<
  TData = Extract<
    Awaited<ReturnType<typeof client.options.v1.exchanges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.options.v1.exchanges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.options.v1.exchanges.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOptionsV1ExchangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.options.v1.exchanges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOptionsV1ExchangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOptionsV1Exchanges<
  TData = Extract<
    Awaited<ReturnType<typeof client.options.v1.exchanges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.options.v1.exchanges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.options.v1.exchanges.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOptionsV1ExchangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.options.v1.exchanges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOptionsV1ExchangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOptionsV1OpenInterestQueryKey(
  options?: Parameters<(typeof client.options.v1)['open-interest']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['options', '/options/v1/open-interest', keyArgs] as const
}

export function getOptionsV1OpenInterestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.options.v1)['open-interest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.options.v1)['open-interest']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.options.v1)['open-interest']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.options.v1)['open-interest']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOptionsV1OpenInterestQueryKey>
  >({
    queryKey: getOptionsV1OpenInterestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.options.v1['open-interest'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOptionsV1OpenInterest<
  TData = Extract<
    Awaited<ReturnType<(typeof client.options.v1)['open-interest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.options.v1)['open-interest']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.options.v1)['open-interest']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOptionsV1OpenInterestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.options.v1)['open-interest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOptionsV1OpenInterestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOptionsV1OpenInterest<
  TData = Extract<
    Awaited<ReturnType<(typeof client.options.v1)['open-interest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.options.v1)['open-interest']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.options.v1)['open-interest']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOptionsV1OpenInterestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.options.v1)['open-interest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOptionsV1OpenInterestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOptionsV1OpenInterestUnderlyingQueryKey(
  options?: Parameters<(typeof client.options.v1)['open-interest']['underlying']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['options', '/options/v1/open-interest/underlying', keyArgs] as const
}

export function getOptionsV1OpenInterestUnderlyingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.options.v1)['open-interest']['underlying']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.options.v1)['open-interest']['underlying']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.options.v1)['open-interest']['underlying']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.options.v1)['open-interest']['underlying']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOptionsV1OpenInterestUnderlyingQueryKey>
  >({
    queryKey: getOptionsV1OpenInterestUnderlyingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.options.v1['open-interest'].underlying.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOptionsV1OpenInterestUnderlying<
  TData = Extract<
    Awaited<ReturnType<(typeof client.options.v1)['open-interest']['underlying']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.options.v1)['open-interest']['underlying']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.options.v1)['open-interest']['underlying']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOptionsV1OpenInterestUnderlyingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.options.v1)['open-interest']['underlying']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOptionsV1OpenInterestUnderlyingQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOptionsV1OpenInterestUnderlying<
  TData = Extract<
    Awaited<ReturnType<(typeof client.options.v1)['open-interest']['underlying']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.options.v1)['open-interest']['underlying']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.options.v1)['open-interest']['underlying']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOptionsV1OpenInterestUnderlyingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.options.v1)['open-interest']['underlying']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOptionsV1OpenInterestUnderlyingQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOptionsV1UnusualTradesQueryKey(
  options?: Parameters<(typeof client.options.v1)['unusual-trades']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['options', '/options/v1/unusual-trades', keyArgs] as const
}

export function getOptionsV1UnusualTradesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.options.v1)['unusual-trades']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.options.v1)['unusual-trades']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.options.v1)['unusual-trades']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.options.v1)['unusual-trades']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOptionsV1UnusualTradesQueryKey>
  >({
    queryKey: getOptionsV1UnusualTradesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.options.v1['unusual-trades'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOptionsV1UnusualTrades<
  TData = Extract<
    Awaited<ReturnType<(typeof client.options.v1)['unusual-trades']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.options.v1)['unusual-trades']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.options.v1)['unusual-trades']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOptionsV1UnusualTradesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.options.v1)['unusual-trades']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOptionsV1UnusualTradesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOptionsV1UnusualTrades<
  TData = Extract<
    Awaited<ReturnType<(typeof client.options.v1)['unusual-trades']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.options.v1)['unusual-trades']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.options.v1)['unusual-trades']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOptionsV1UnusualTradesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.options.v1)['unusual-trades']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOptionsV1UnusualTradesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOptionsV3QuotesTickerQueryKey(
  params: Parameters<typeof client.options.v3.quotes>[0],
  options?: Parameters<ReturnType<typeof client.options.v3.quotes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['options', '/options/v3/quotes/{ticker}', params, keyArgs] as const
}

export function getOptionsV3QuotesTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.options.v3.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.options.v3.quotes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.options.v3.quotes>[0],
  options?: Parameters<ReturnType<typeof client.options.v3.quotes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.options.v3.quotes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOptionsV3QuotesTickerQueryKey>
  >({
    queryKey: getOptionsV3QuotesTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.options.v3
        .quotes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOptionsV3QuotesTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.options.v3.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.options.v3.quotes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.options.v3.quotes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.options.v3.quotes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOptionsV3QuotesTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.options.v3.quotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOptionsV3QuotesTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOptionsV3QuotesTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.options.v3.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.options.v3.quotes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.options.v3.quotes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.options.v3.quotes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOptionsV3QuotesTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.options.v3.quotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOptionsV3QuotesTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOptionsV3TradesTickerQueryKey(
  params: Parameters<typeof client.options.v3.trades>[0],
  options?: Parameters<ReturnType<typeof client.options.v3.trades>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['options', '/options/v3/trades/{ticker}', params, keyArgs] as const
}

export function getOptionsV3TradesTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.options.v3.trades>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.options.v3.trades>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.options.v3.trades>[0],
  options?: Parameters<ReturnType<typeof client.options.v3.trades>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.options.v3.trades>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOptionsV3TradesTickerQueryKey>
  >({
    queryKey: getOptionsV3TradesTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.options.v3
        .trades(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOptionsV3TradesTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.options.v3.trades>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.options.v3.trades>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.options.v3.trades>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.options.v3.trades>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOptionsV3TradesTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.options.v3.trades>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOptionsV3TradesTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOptionsV3TradesTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.options.v3.trades>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.options.v3.trades>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.options.v3.trades>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.options.v3.trades>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOptionsV3TradesTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.options.v3.trades>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOptionsV3TradesTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStocksDevTradesTickerQueryKey(
  params: Parameters<typeof client.stocks.dev.trades>[0],
  options?: Parameters<ReturnType<typeof client.stocks.dev.trades>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/dev/trades/{ticker}', params, keyArgs] as const
}

export function getStocksDevTradesTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stocks.dev.trades>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stocks.dev.trades>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stocks.dev.trades>[0],
  options?: Parameters<ReturnType<typeof client.stocks.dev.trades>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stocks.dev.trades>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStocksDevTradesTickerQueryKey>
  >({
    queryKey: getStocksDevTradesTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stocks.dev
        .trades(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStocksDevTradesTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stocks.dev.trades>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stocks.dev.trades>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stocks.dev.trades>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stocks.dev.trades>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksDevTradesTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stocks.dev.trades>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStocksDevTradesTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStocksDevTradesTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stocks.dev.trades>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stocks.dev.trades>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stocks.dev.trades>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stocks.dev.trades>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksDevTradesTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stocks.dev.trades>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStocksDevTradesTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStocksFilings10KVXSectionsQueryKey(
  options?: Parameters<(typeof client.stocks.filings)['10-K']['vX']['sections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/filings/10-K/vX/sections', keyArgs] as const
}

export function getStocksFilings10KVXSectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.filings)['10-K']['vX']['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.filings)['10-K']['vX']['sections']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.stocks.filings)['10-K']['vX']['sections']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.stocks.filings)['10-K']['vX']['sections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStocksFilings10KVXSectionsQueryKey>
  >({
    queryKey: getStocksFilings10KVXSectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stocks.filings['10-K'].vX.sections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStocksFilings10KVXSections<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.filings)['10-K']['vX']['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.filings)['10-K']['vX']['sections']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.filings)['10-K']['vX']['sections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksFilings10KVXSectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.filings)['10-K']['vX']['sections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStocksFilings10KVXSectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStocksFilings10KVXSections<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.filings)['10-K']['vX']['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.filings)['10-K']['vX']['sections']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.filings)['10-K']['vX']['sections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksFilings10KVXSectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.filings)['10-K']['vX']['sections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStocksFilings10KVXSectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStocksFilings10KVX0SectionsQueryKey(
  options?: Parameters<(typeof client.stocks.filings)['10-K']['vX_0']['sections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/filings/10-K/vX_0/sections', keyArgs] as const
}

export function getStocksFilings10KVX0SectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.filings)['10-K']['vX_0']['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.filings)['10-K']['vX_0']['sections']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.stocks.filings)['10-K']['vX_0']['sections']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.stocks.filings)['10-K']['vX_0']['sections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStocksFilings10KVX0SectionsQueryKey>
  >({
    queryKey: getStocksFilings10KVX0SectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stocks.filings['10-K'].vX_0.sections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStocksFilings10KVX0Sections<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.filings)['10-K']['vX_0']['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.filings)['10-K']['vX_0']['sections']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.filings)['10-K']['vX_0']['sections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksFilings10KVX0SectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.filings)['10-K']['vX_0']['sections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStocksFilings10KVX0SectionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStocksFilings10KVX0Sections<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.filings)['10-K']['vX_0']['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.filings)['10-K']['vX_0']['sections']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.filings)['10-K']['vX_0']['sections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksFilings10KVX0SectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.filings)['10-K']['vX_0']['sections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStocksFilings10KVX0SectionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStocksFilings8KVXDisclosuresQueryKey(
  options?: Parameters<(typeof client.stocks.filings)['8-K']['vX']['disclosures']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/filings/8-K/vX/disclosures', keyArgs] as const
}

export function getStocksFilings8KVXDisclosuresQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.filings)['8-K']['vX']['disclosures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.filings)['8-K']['vX']['disclosures']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.stocks.filings)['8-K']['vX']['disclosures']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.stocks.filings)['8-K']['vX']['disclosures']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStocksFilings8KVXDisclosuresQueryKey>
  >({
    queryKey: getStocksFilings8KVXDisclosuresQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stocks.filings['8-K'].vX.disclosures.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStocksFilings8KVXDisclosures<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.filings)['8-K']['vX']['disclosures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.filings)['8-K']['vX']['disclosures']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.filings)['8-K']['vX']['disclosures']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksFilings8KVXDisclosuresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.filings)['8-K']['vX']['disclosures']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStocksFilings8KVXDisclosuresQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStocksFilings8KVXDisclosures<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.filings)['8-K']['vX']['disclosures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.filings)['8-K']['vX']['disclosures']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.filings)['8-K']['vX']['disclosures']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksFilings8KVXDisclosuresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.filings)['8-K']['vX']['disclosures']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStocksFilings8KVXDisclosuresQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStocksFilings8KVXTextQueryKey(
  options?: Parameters<(typeof client.stocks.filings)['8-K']['vX']['text']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/filings/8-K/vX/text', keyArgs] as const
}

export function getStocksFilings8KVXTextQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.filings)['8-K']['vX']['text']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.filings)['8-K']['vX']['text']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.stocks.filings)['8-K']['vX']['text']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.stocks.filings)['8-K']['vX']['text']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStocksFilings8KVXTextQueryKey>
  >({
    queryKey: getStocksFilings8KVXTextQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stocks.filings['8-K'].vX.text.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStocksFilings8KVXText<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.filings)['8-K']['vX']['text']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.filings)['8-K']['vX']['text']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.filings)['8-K']['vX']['text']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksFilings8KVXTextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.filings)['8-K']['vX']['text']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStocksFilings8KVXTextQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStocksFilings8KVXText<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.filings)['8-K']['vX']['text']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.filings)['8-K']['vX']['text']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.filings)['8-K']['vX']['text']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksFilings8KVXTextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.filings)['8-K']['vX']['text']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStocksFilings8KVXTextQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStocksFilingsVX13FQueryKey(
  options?: Parameters<(typeof client.stocks.filings.vX)['13-F']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/filings/vX/13-F', keyArgs] as const
}

export function getStocksFilingsVX13FQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['13-F']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['13-F']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.stocks.filings.vX)['13-F']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.stocks.filings.vX)['13-F']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStocksFilingsVX13FQueryKey>
  >({
    queryKey: getStocksFilingsVX13FQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stocks.filings.vX['13-F'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStocksFilingsVX13F<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['13-F']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['13-F']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.filings.vX)['13-F']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksFilingsVX13FQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.filings.vX)['13-F']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStocksFilingsVX13FQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStocksFilingsVX13F<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['13-F']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['13-F']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.filings.vX)['13-F']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksFilingsVX13FQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.filings.vX)['13-F']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStocksFilingsVX13FQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStocksFilingsVXForm3QueryKey(
  options?: Parameters<(typeof client.stocks.filings.vX)['form-3']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/filings/vX/form-3', keyArgs] as const
}

export function getStocksFilingsVXForm3QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-3']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-3']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.stocks.filings.vX)['form-3']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-3']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStocksFilingsVXForm3QueryKey>
  >({
    queryKey: getStocksFilingsVXForm3QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stocks.filings.vX['form-3'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStocksFilingsVXForm3<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-3']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-3']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-3']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksFilingsVXForm3QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.filings.vX)['form-3']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStocksFilingsVXForm3QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStocksFilingsVXForm3<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-3']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-3']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-3']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksFilingsVXForm3QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.filings.vX)['form-3']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStocksFilingsVXForm3QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStocksFilingsVXForm4QueryKey(
  options?: Parameters<(typeof client.stocks.filings.vX)['form-4']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/filings/vX/form-4', keyArgs] as const
}

export function getStocksFilingsVXForm4QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-4']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-4']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.stocks.filings.vX)['form-4']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-4']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStocksFilingsVXForm4QueryKey>
  >({
    queryKey: getStocksFilingsVXForm4QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stocks.filings.vX['form-4'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStocksFilingsVXForm4<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-4']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-4']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-4']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksFilingsVXForm4QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.filings.vX)['form-4']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStocksFilingsVXForm4QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStocksFilingsVXForm4<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-4']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-4']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-4']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksFilingsVXForm4QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.filings.vX)['form-4']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStocksFilingsVXForm4QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStocksFilingsVXForm5QueryKey(
  options?: Parameters<(typeof client.stocks.filings.vX)['form-5']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/filings/vX/form-5', keyArgs] as const
}

export function getStocksFilingsVXForm5QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-5']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-5']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.stocks.filings.vX)['form-5']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-5']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStocksFilingsVXForm5QueryKey>
  >({
    queryKey: getStocksFilingsVXForm5QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stocks.filings.vX['form-5'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStocksFilingsVXForm5<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-5']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-5']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-5']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksFilingsVXForm5QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.filings.vX)['form-5']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStocksFilingsVXForm5QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStocksFilingsVXForm5<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-5']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-5']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-5']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksFilingsVXForm5QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.filings.vX)['form-5']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStocksFilingsVXForm5QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStocksFilingsVXIndexQueryKey(
  options?: Parameters<typeof client.stocks.filings.vX.index.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/filings/vX/index', keyArgs] as const
}

export function getStocksFilingsVXIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.stocks.filings.vX.index.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stocks.filings.vX.index.get>>['error'], null>,
>(options?: Parameters<typeof client.stocks.filings.vX.index.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.stocks.filings.vX.index.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStocksFilingsVXIndexQueryKey>
  >({
    queryKey: getStocksFilingsVXIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stocks.filings.vX.index.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStocksFilingsVXIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.stocks.filings.vX.index.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stocks.filings.vX.index.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stocks.filings.vX.index.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksFilingsVXIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.filings.vX.index.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStocksFilingsVXIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStocksFilingsVXIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.stocks.filings.vX.index.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stocks.filings.vX.index.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stocks.filings.vX.index.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksFilingsVXIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.filings.vX.index.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStocksFilingsVXIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStocksFilingsVXRiskFactorsQueryKey(
  options?: Parameters<(typeof client.stocks.filings.vX)['risk-factors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/filings/vX/risk-factors', keyArgs] as const
}

export function getStocksFilingsVXRiskFactorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['risk-factors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['risk-factors']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.stocks.filings.vX)['risk-factors']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.stocks.filings.vX)['risk-factors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStocksFilingsVXRiskFactorsQueryKey>
  >({
    queryKey: getStocksFilingsVXRiskFactorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stocks.filings.vX['risk-factors'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStocksFilingsVXRiskFactors<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['risk-factors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['risk-factors']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.filings.vX)['risk-factors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksFilingsVXRiskFactorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.filings.vX)['risk-factors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStocksFilingsVXRiskFactorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStocksFilingsVXRiskFactors<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['risk-factors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.filings.vX)['risk-factors']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.filings.vX)['risk-factors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksFilingsVXRiskFactorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.filings.vX)['risk-factors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStocksFilingsVXRiskFactorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStocksFinancialsV1BalanceSheetsQueryKey(
  options?: Parameters<(typeof client.stocks.financials.v1)['balance-sheets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/financials/v1/balance-sheets', keyArgs] as const
}

export function getStocksFinancialsV1BalanceSheetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.financials.v1)['balance-sheets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.financials.v1)['balance-sheets']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.stocks.financials.v1)['balance-sheets']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.stocks.financials.v1)['balance-sheets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStocksFinancialsV1BalanceSheetsQueryKey>
  >({
    queryKey: getStocksFinancialsV1BalanceSheetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stocks.financials.v1['balance-sheets'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStocksFinancialsV1BalanceSheets<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.financials.v1)['balance-sheets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.financials.v1)['balance-sheets']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.financials.v1)['balance-sheets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksFinancialsV1BalanceSheetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.financials.v1)['balance-sheets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStocksFinancialsV1BalanceSheetsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStocksFinancialsV1BalanceSheets<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.financials.v1)['balance-sheets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.financials.v1)['balance-sheets']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.financials.v1)['balance-sheets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksFinancialsV1BalanceSheetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.financials.v1)['balance-sheets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStocksFinancialsV1BalanceSheetsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStocksFinancialsV1CashFlowStatementsQueryKey(
  options?: Parameters<(typeof client.stocks.financials.v1)['cash-flow-statements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/financials/v1/cash-flow-statements', keyArgs] as const
}

export function getStocksFinancialsV1CashFlowStatementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.financials.v1)['cash-flow-statements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.stocks.financials.v1)['cash-flow-statements']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.stocks.financials.v1)['cash-flow-statements']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.stocks.financials.v1)['cash-flow-statements']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStocksFinancialsV1CashFlowStatementsQueryKey>
  >({
    queryKey: getStocksFinancialsV1CashFlowStatementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stocks.financials.v1['cash-flow-statements'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStocksFinancialsV1CashFlowStatements<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.financials.v1)['cash-flow-statements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.stocks.financials.v1)['cash-flow-statements']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.financials.v1)['cash-flow-statements']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksFinancialsV1CashFlowStatementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.financials.v1)['cash-flow-statements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStocksFinancialsV1CashFlowStatementsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStocksFinancialsV1CashFlowStatements<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.financials.v1)['cash-flow-statements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.stocks.financials.v1)['cash-flow-statements']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.financials.v1)['cash-flow-statements']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksFinancialsV1CashFlowStatementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.financials.v1)['cash-flow-statements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStocksFinancialsV1CashFlowStatementsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStocksFinancialsV1IncomeStatementsQueryKey(
  options?: Parameters<(typeof client.stocks.financials.v1)['income-statements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/financials/v1/income-statements', keyArgs] as const
}

export function getStocksFinancialsV1IncomeStatementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.financials.v1)['income-statements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.financials.v1)['income-statements']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.stocks.financials.v1)['income-statements']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.stocks.financials.v1)['income-statements']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStocksFinancialsV1IncomeStatementsQueryKey>
  >({
    queryKey: getStocksFinancialsV1IncomeStatementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stocks.financials.v1['income-statements'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStocksFinancialsV1IncomeStatements<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.financials.v1)['income-statements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.financials.v1)['income-statements']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.financials.v1)['income-statements']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksFinancialsV1IncomeStatementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.financials.v1)['income-statements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStocksFinancialsV1IncomeStatementsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStocksFinancialsV1IncomeStatements<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.financials.v1)['income-statements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.financials.v1)['income-statements']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.financials.v1)['income-statements']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksFinancialsV1IncomeStatementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.financials.v1)['income-statements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStocksFinancialsV1IncomeStatementsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStocksFinancialsV1RatiosQueryKey(
  options?: Parameters<typeof client.stocks.financials.v1.ratios.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/financials/v1/ratios', keyArgs] as const
}

export function getStocksFinancialsV1RatiosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.stocks.financials.v1.ratios.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.stocks.financials.v1.ratios.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.stocks.financials.v1.ratios.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.stocks.financials.v1.ratios.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStocksFinancialsV1RatiosQueryKey>
  >({
    queryKey: getStocksFinancialsV1RatiosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stocks.financials.v1.ratios.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStocksFinancialsV1Ratios<
  TData = Extract<
    Awaited<ReturnType<typeof client.stocks.financials.v1.ratios.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.stocks.financials.v1.ratios.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stocks.financials.v1.ratios.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksFinancialsV1RatiosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.financials.v1.ratios.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStocksFinancialsV1RatiosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStocksFinancialsV1Ratios<
  TData = Extract<
    Awaited<ReturnType<typeof client.stocks.financials.v1.ratios.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.stocks.financials.v1.ratios.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stocks.financials.v1.ratios.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksFinancialsV1RatiosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.financials.v1.ratios.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStocksFinancialsV1RatiosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStocksInsidersVXActivityQueryKey(
  options?: Parameters<typeof client.stocks.insiders.vX.activity.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/insiders/vX/activity', keyArgs] as const
}

export function getStocksInsidersVXActivityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.stocks.insiders.vX.activity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.stocks.insiders.vX.activity.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.stocks.insiders.vX.activity.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.stocks.insiders.vX.activity.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStocksInsidersVXActivityQueryKey>
  >({
    queryKey: getStocksInsidersVXActivityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stocks.insiders.vX.activity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStocksInsidersVXActivity<
  TData = Extract<
    Awaited<ReturnType<typeof client.stocks.insiders.vX.activity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.stocks.insiders.vX.activity.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stocks.insiders.vX.activity.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksInsidersVXActivityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.insiders.vX.activity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStocksInsidersVXActivityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStocksInsidersVXActivity<
  TData = Extract<
    Awaited<ReturnType<typeof client.stocks.insiders.vX.activity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.stocks.insiders.vX.activity.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stocks.insiders.vX.activity.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksInsidersVXActivityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.insiders.vX.activity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStocksInsidersVXActivityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStocksInsidersVXHoldingsQueryKey(
  options?: Parameters<typeof client.stocks.insiders.vX.holdings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/insiders/vX/holdings', keyArgs] as const
}

export function getStocksInsidersVXHoldingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.stocks.insiders.vX.holdings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.stocks.insiders.vX.holdings.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.stocks.insiders.vX.holdings.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.stocks.insiders.vX.holdings.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStocksInsidersVXHoldingsQueryKey>
  >({
    queryKey: getStocksInsidersVXHoldingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stocks.insiders.vX.holdings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStocksInsidersVXHoldings<
  TData = Extract<
    Awaited<ReturnType<typeof client.stocks.insiders.vX.holdings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.stocks.insiders.vX.holdings.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stocks.insiders.vX.holdings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksInsidersVXHoldingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.insiders.vX.holdings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStocksInsidersVXHoldingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStocksInsidersVXHoldings<
  TData = Extract<
    Awaited<ReturnType<typeof client.stocks.insiders.vX.holdings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.stocks.insiders.vX.holdings.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stocks.insiders.vX.holdings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksInsidersVXHoldingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.insiders.vX.holdings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStocksInsidersVXHoldingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStocksTaxonomiesVXDisclosuresQueryKey(
  options?: Parameters<typeof client.stocks.taxonomies.vX.disclosures.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/taxonomies/vX/disclosures', keyArgs] as const
}

export function getStocksTaxonomiesVXDisclosuresQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.stocks.taxonomies.vX.disclosures.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.stocks.taxonomies.vX.disclosures.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.stocks.taxonomies.vX.disclosures.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.stocks.taxonomies.vX.disclosures.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStocksTaxonomiesVXDisclosuresQueryKey>
  >({
    queryKey: getStocksTaxonomiesVXDisclosuresQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stocks.taxonomies.vX.disclosures.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStocksTaxonomiesVXDisclosures<
  TData = Extract<
    Awaited<ReturnType<typeof client.stocks.taxonomies.vX.disclosures.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.stocks.taxonomies.vX.disclosures.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stocks.taxonomies.vX.disclosures.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksTaxonomiesVXDisclosuresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.taxonomies.vX.disclosures.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStocksTaxonomiesVXDisclosuresQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStocksTaxonomiesVXDisclosures<
  TData = Extract<
    Awaited<ReturnType<typeof client.stocks.taxonomies.vX.disclosures.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.stocks.taxonomies.vX.disclosures.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stocks.taxonomies.vX.disclosures.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksTaxonomiesVXDisclosuresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.taxonomies.vX.disclosures.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStocksTaxonomiesVXDisclosuresQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStocksTaxonomiesVXRiskFactorsQueryKey(
  options?: Parameters<(typeof client.stocks.taxonomies.vX)['risk-factors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/taxonomies/vX/risk-factors', keyArgs] as const
}

export function getStocksTaxonomiesVXRiskFactorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.taxonomies.vX)['risk-factors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.taxonomies.vX)['risk-factors']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.stocks.taxonomies.vX)['risk-factors']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.stocks.taxonomies.vX)['risk-factors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStocksTaxonomiesVXRiskFactorsQueryKey>
  >({
    queryKey: getStocksTaxonomiesVXRiskFactorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stocks.taxonomies.vX['risk-factors'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStocksTaxonomiesVXRiskFactors<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.taxonomies.vX)['risk-factors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.taxonomies.vX)['risk-factors']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.taxonomies.vX)['risk-factors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksTaxonomiesVXRiskFactorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.taxonomies.vX)['risk-factors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStocksTaxonomiesVXRiskFactorsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStocksTaxonomiesVXRiskFactors<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.taxonomies.vX)['risk-factors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.taxonomies.vX)['risk-factors']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.taxonomies.vX)['risk-factors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksTaxonomiesVXRiskFactorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.taxonomies.vX)['risk-factors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStocksTaxonomiesVXRiskFactorsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStocksV1DividendsQueryKey(
  options?: Parameters<typeof client.stocks.v1.dividends.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/v1/dividends', keyArgs] as const
}

export function getStocksV1DividendsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.stocks.v1.dividends.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stocks.v1.dividends.get>>['error'], null>,
>(options?: Parameters<typeof client.stocks.v1.dividends.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stocks.v1.dividends.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStocksV1DividendsQueryKey>
  >({
    queryKey: getStocksV1DividendsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stocks.v1.dividends.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStocksV1Dividends<
  TData = Extract<
    Awaited<ReturnType<typeof client.stocks.v1.dividends.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stocks.v1.dividends.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stocks.v1.dividends.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksV1DividendsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.v1.dividends.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStocksV1DividendsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStocksV1Dividends<
  TData = Extract<
    Awaited<ReturnType<typeof client.stocks.v1.dividends.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stocks.v1.dividends.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stocks.v1.dividends.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksV1DividendsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.v1.dividends.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStocksV1DividendsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStocksV1ExchangesQueryKey(
  options?: Parameters<typeof client.stocks.v1.exchanges.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/v1/exchanges', keyArgs] as const
}

export function getStocksV1ExchangesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.stocks.v1.exchanges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stocks.v1.exchanges.get>>['error'], null>,
>(options?: Parameters<typeof client.stocks.v1.exchanges.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stocks.v1.exchanges.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStocksV1ExchangesQueryKey>
  >({
    queryKey: getStocksV1ExchangesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stocks.v1.exchanges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStocksV1Exchanges<
  TData = Extract<
    Awaited<ReturnType<typeof client.stocks.v1.exchanges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stocks.v1.exchanges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stocks.v1.exchanges.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksV1ExchangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.v1.exchanges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStocksV1ExchangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStocksV1Exchanges<
  TData = Extract<
    Awaited<ReturnType<typeof client.stocks.v1.exchanges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stocks.v1.exchanges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.stocks.v1.exchanges.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksV1ExchangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.v1.exchanges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStocksV1ExchangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStocksV1ShortInterestQueryKey(
  options?: Parameters<(typeof client.stocks.v1)['short-interest']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/v1/short-interest', keyArgs] as const
}

export function getStocksV1ShortInterestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.v1)['short-interest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.v1)['short-interest']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.stocks.v1)['short-interest']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.stocks.v1)['short-interest']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStocksV1ShortInterestQueryKey>
  >({
    queryKey: getStocksV1ShortInterestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stocks.v1['short-interest'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStocksV1ShortInterest<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.v1)['short-interest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.v1)['short-interest']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.v1)['short-interest']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksV1ShortInterestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.v1)['short-interest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStocksV1ShortInterestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStocksV1ShortInterest<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.v1)['short-interest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.v1)['short-interest']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.v1)['short-interest']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksV1ShortInterestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.v1)['short-interest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStocksV1ShortInterestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStocksV1ShortVolumeQueryKey(
  options?: Parameters<(typeof client.stocks.v1)['short-volume']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/v1/short-volume', keyArgs] as const
}

export function getStocksV1ShortVolumeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.v1)['short-volume']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.v1)['short-volume']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.stocks.v1)['short-volume']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.stocks.v1)['short-volume']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStocksV1ShortVolumeQueryKey>
  >({
    queryKey: getStocksV1ShortVolumeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stocks.v1['short-volume'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStocksV1ShortVolume<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.v1)['short-volume']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.v1)['short-volume']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.v1)['short-volume']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksV1ShortVolumeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.v1)['short-volume']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStocksV1ShortVolumeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStocksV1ShortVolume<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stocks.v1)['short-volume']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stocks.v1)['short-volume']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stocks.v1)['short-volume']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStocksV1ShortVolumeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.v1)['short-volume']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStocksV1ShortVolumeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStocksV1SplitsQueryKey(
  options?: Parameters<typeof client.stocks.v1.splits.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/v1/splits', keyArgs] as const
}

export function getStocksV1SplitsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stocks.v1.splits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stocks.v1.splits.get>>['error'], null>,
>(options?: Parameters<typeof client.stocks.v1.splits.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stocks.v1.splits.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStocksV1SplitsQueryKey>
  >({
    queryKey: getStocksV1SplitsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stocks.v1.splits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStocksV1Splits<
  TData = Extract<Awaited<ReturnType<typeof client.stocks.v1.splits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stocks.v1.splits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stocks.v1.splits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStocksV1SplitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.v1.splits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStocksV1SplitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStocksV1Splits<
  TData = Extract<Awaited<ReturnType<typeof client.stocks.v1.splits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stocks.v1.splits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stocks.v1.splits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStocksV1SplitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.v1.splits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStocksV1SplitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStocksVXFloatQueryKey(
  options?: Parameters<typeof client.stocks.vX.float.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/vX/float', keyArgs] as const
}

export function getStocksVXFloatQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stocks.vX.float.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stocks.vX.float.get>>['error'], null>,
>(options?: Parameters<typeof client.stocks.vX.float.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stocks.vX.float.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStocksVXFloatQueryKey>
  >({
    queryKey: getStocksVXFloatQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stocks.vX.float.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStocksVXFloat<
  TData = Extract<Awaited<ReturnType<typeof client.stocks.vX.float.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stocks.vX.float.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stocks.vX.float.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStocksVXFloatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.vX.float.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStocksVXFloatQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStocksVXFloat<
  TData = Extract<Awaited<ReturnType<typeof client.stocks.vX.float.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stocks.vX.float.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stocks.vX.float.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStocksVXFloatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.vX.float.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStocksVXFloatQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTmxV1CorporateEventsQueryKey(
  options?: Parameters<(typeof client.tmx.v1)['corporate-events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tmx', '/tmx/v1/corporate-events', keyArgs] as const
}

export function getTmxV1CorporateEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tmx.v1)['corporate-events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tmx.v1)['corporate-events']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.tmx.v1)['corporate-events']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tmx.v1)['corporate-events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTmxV1CorporateEventsQueryKey>
  >({
    queryKey: getTmxV1CorporateEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tmx.v1['corporate-events'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTmxV1CorporateEvents<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tmx.v1)['corporate-events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tmx.v1)['corporate-events']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.tmx.v1)['corporate-events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTmxV1CorporateEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tmx.v1)['corporate-events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTmxV1CorporateEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTmxV1CorporateEvents<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tmx.v1)['corporate-events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tmx.v1)['corporate-events']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.tmx.v1)['corporate-events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTmxV1CorporateEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tmx.v1)['corporate-events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTmxV1CorporateEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1ConversionFromToQueryKey(
  params: Parameters<typeof client.v1.conversion>[0],
  params2: Parameters<ReturnType<typeof client.v1.conversion>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.conversion>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/conversion/{from}/{to}', params, params2, keyArgs] as const
}

export function getV1ConversionFromToQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.conversion>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.conversion>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.conversion>[0],
  params2: Parameters<ReturnType<typeof client.v1.conversion>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.conversion>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.conversion>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConversionFromToQueryKey>
  >({
    queryKey: getV1ConversionFromToQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .conversion(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConversionFromTo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.conversion>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.conversion>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.conversion>[0],
  params2: Parameters<ReturnType<typeof client.v1.conversion>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.conversion>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConversionFromToQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.conversion>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ConversionFromToQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ConversionFromTo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.conversion>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.conversion>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.conversion>[0],
  params2: Parameters<ReturnType<typeof client.v1.conversion>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.conversion>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConversionFromToQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.conversion>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ConversionFromToQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1HistoricCryptoFromToDateQueryKey(
  params: Parameters<typeof client.v1.historic.crypto>[0],
  params2: Parameters<ReturnType<typeof client.v1.historic.crypto>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.historic.crypto>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.historic.crypto>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/historic/crypto/{from}/{to}/{date}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getV1HistoricCryptoFromToDateQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.historic.crypto>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.historic.crypto>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.historic.crypto>[0],
  params2: Parameters<ReturnType<typeof client.v1.historic.crypto>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.historic.crypto>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.historic.crypto>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.historic.crypto>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1HistoricCryptoFromToDateQueryKey>
  >({
    queryKey: getV1HistoricCryptoFromToDateQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.historic
        .crypto(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1HistoricCryptoFromToDate<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.historic.crypto>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.historic.crypto>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.historic.crypto>[0],
  params2: Parameters<ReturnType<typeof client.v1.historic.crypto>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.historic.crypto>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.historic.crypto>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1HistoricCryptoFromToDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.historic.crypto>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1HistoricCryptoFromToDateQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1HistoricCryptoFromToDate<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.historic.crypto>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.historic.crypto>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.historic.crypto>[0],
  params2: Parameters<ReturnType<typeof client.v1.historic.crypto>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.historic.crypto>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.historic.crypto>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1HistoricCryptoFromToDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.historic.crypto>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1HistoricCryptoFromToDateQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1HistoricForexFromToDateQueryKey(
  params: Parameters<typeof client.v1.historic.forex>[0],
  params2: Parameters<ReturnType<typeof client.v1.historic.forex>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.historic.forex>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.historic.forex>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/historic/forex/{from}/{to}/{date}', params, params2, params3, keyArgs] as const
}

export function getV1HistoricForexFromToDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.historic.forex>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.historic.forex>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.historic.forex>[0],
  params2: Parameters<ReturnType<typeof client.v1.historic.forex>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.historic.forex>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.historic.forex>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.historic.forex>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1HistoricForexFromToDateQueryKey>
  >({
    queryKey: getV1HistoricForexFromToDateQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.historic
        .forex(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1HistoricForexFromToDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.historic.forex>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.historic.forex>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.historic.forex>[0],
  params2: Parameters<ReturnType<typeof client.v1.historic.forex>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.historic.forex>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.historic.forex>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1HistoricForexFromToDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.historic.forex>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1HistoricForexFromToDateQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1HistoricForexFromToDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.historic.forex>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.historic.forex>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.historic.forex>[0],
  params2: Parameters<ReturnType<typeof client.v1.historic.forex>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.historic.forex>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.historic.forex>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1HistoricForexFromToDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.historic.forex>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1HistoricForexFromToDateQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1IndicatorsEmaCryptoTickerQueryKey(
  params: Parameters<typeof client.v1.indicators.ema>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/ema/{cryptoTicker}', params, keyArgs] as const
}

export function getV1IndicatorsEmaCryptoTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.ema>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1IndicatorsEmaCryptoTickerQueryKey>
  >({
    queryKey: getV1IndicatorsEmaCryptoTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.indicators
        .ema(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1IndicatorsEmaCryptoTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.ema>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsEmaCryptoTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1IndicatorsEmaCryptoTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1IndicatorsEmaCryptoTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.ema>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsEmaCryptoTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1IndicatorsEmaCryptoTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1IndicatorsEmaFxTickerQueryKey(
  params: Parameters<typeof client.v1.indicators.ema>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/ema/{fxTicker}', params, keyArgs] as const
}

export function getV1IndicatorsEmaFxTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.ema>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1IndicatorsEmaFxTickerQueryKey>
  >({
    queryKey: getV1IndicatorsEmaFxTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.indicators
        .ema(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1IndicatorsEmaFxTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.ema>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsEmaFxTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1IndicatorsEmaFxTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1IndicatorsEmaFxTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.ema>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsEmaFxTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1IndicatorsEmaFxTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1IndicatorsEmaIndicesTickerQueryKey(
  params: Parameters<typeof client.v1.indicators.ema>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/ema/{indicesTicker}', params, keyArgs] as const
}

export function getV1IndicatorsEmaIndicesTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.ema>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1IndicatorsEmaIndicesTickerQueryKey>
  >({
    queryKey: getV1IndicatorsEmaIndicesTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.indicators
        .ema(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1IndicatorsEmaIndicesTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.ema>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsEmaIndicesTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1IndicatorsEmaIndicesTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1IndicatorsEmaIndicesTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.ema>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsEmaIndicesTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1IndicatorsEmaIndicesTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1IndicatorsEmaOptionsTickerQueryKey(
  params: Parameters<typeof client.v1.indicators.ema>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/ema/{optionsTicker}', params, keyArgs] as const
}

export function getV1IndicatorsEmaOptionsTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.ema>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1IndicatorsEmaOptionsTickerQueryKey>
  >({
    queryKey: getV1IndicatorsEmaOptionsTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.indicators
        .ema(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1IndicatorsEmaOptionsTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.ema>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsEmaOptionsTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1IndicatorsEmaOptionsTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1IndicatorsEmaOptionsTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.ema>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsEmaOptionsTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1IndicatorsEmaOptionsTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1IndicatorsEmaStockTickerQueryKey(
  params: Parameters<typeof client.v1.indicators.ema>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/ema/{stockTicker}', params, keyArgs] as const
}

export function getV1IndicatorsEmaStockTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.ema>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1IndicatorsEmaStockTickerQueryKey>
  >({
    queryKey: getV1IndicatorsEmaStockTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.indicators
        .ema(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1IndicatorsEmaStockTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.ema>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsEmaStockTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1IndicatorsEmaStockTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1IndicatorsEmaStockTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.ema>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsEmaStockTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1IndicatorsEmaStockTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1IndicatorsMacdCryptoTickerQueryKey(
  params: Parameters<typeof client.v1.indicators.macd>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/macd/{cryptoTicker}', params, keyArgs] as const
}

export function getV1IndicatorsMacdCryptoTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.macd>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1IndicatorsMacdCryptoTickerQueryKey>
  >({
    queryKey: getV1IndicatorsMacdCryptoTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.indicators
        .macd(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1IndicatorsMacdCryptoTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.macd>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsMacdCryptoTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1IndicatorsMacdCryptoTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1IndicatorsMacdCryptoTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.macd>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsMacdCryptoTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1IndicatorsMacdCryptoTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1IndicatorsMacdFxTickerQueryKey(
  params: Parameters<typeof client.v1.indicators.macd>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/macd/{fxTicker}', params, keyArgs] as const
}

export function getV1IndicatorsMacdFxTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.macd>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1IndicatorsMacdFxTickerQueryKey>
  >({
    queryKey: getV1IndicatorsMacdFxTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.indicators
        .macd(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1IndicatorsMacdFxTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.macd>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsMacdFxTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1IndicatorsMacdFxTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1IndicatorsMacdFxTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.macd>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsMacdFxTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1IndicatorsMacdFxTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1IndicatorsMacdIndicesTickerQueryKey(
  params: Parameters<typeof client.v1.indicators.macd>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/macd/{indicesTicker}', params, keyArgs] as const
}

export function getV1IndicatorsMacdIndicesTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.macd>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1IndicatorsMacdIndicesTickerQueryKey>
  >({
    queryKey: getV1IndicatorsMacdIndicesTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.indicators
        .macd(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1IndicatorsMacdIndicesTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.macd>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsMacdIndicesTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1IndicatorsMacdIndicesTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1IndicatorsMacdIndicesTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.macd>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsMacdIndicesTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1IndicatorsMacdIndicesTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1IndicatorsMacdOptionsTickerQueryKey(
  params: Parameters<typeof client.v1.indicators.macd>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/macd/{optionsTicker}', params, keyArgs] as const
}

export function getV1IndicatorsMacdOptionsTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.macd>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1IndicatorsMacdOptionsTickerQueryKey>
  >({
    queryKey: getV1IndicatorsMacdOptionsTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.indicators
        .macd(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1IndicatorsMacdOptionsTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.macd>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsMacdOptionsTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1IndicatorsMacdOptionsTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1IndicatorsMacdOptionsTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.macd>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsMacdOptionsTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1IndicatorsMacdOptionsTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1IndicatorsMacdStockTickerQueryKey(
  params: Parameters<typeof client.v1.indicators.macd>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/macd/{stockTicker}', params, keyArgs] as const
}

export function getV1IndicatorsMacdStockTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.macd>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1IndicatorsMacdStockTickerQueryKey>
  >({
    queryKey: getV1IndicatorsMacdStockTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.indicators
        .macd(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1IndicatorsMacdStockTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.macd>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsMacdStockTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1IndicatorsMacdStockTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1IndicatorsMacdStockTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.macd>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsMacdStockTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1IndicatorsMacdStockTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1IndicatorsRsiCryptoTickerQueryKey(
  params: Parameters<typeof client.v1.indicators.rsi>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/rsi/{cryptoTicker}', params, keyArgs] as const
}

export function getV1IndicatorsRsiCryptoTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.rsi>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1IndicatorsRsiCryptoTickerQueryKey>
  >({
    queryKey: getV1IndicatorsRsiCryptoTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.indicators
        .rsi(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1IndicatorsRsiCryptoTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.rsi>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsRsiCryptoTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1IndicatorsRsiCryptoTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1IndicatorsRsiCryptoTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.rsi>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsRsiCryptoTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1IndicatorsRsiCryptoTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1IndicatorsRsiFxTickerQueryKey(
  params: Parameters<typeof client.v1.indicators.rsi>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/rsi/{fxTicker}', params, keyArgs] as const
}

export function getV1IndicatorsRsiFxTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.rsi>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1IndicatorsRsiFxTickerQueryKey>
  >({
    queryKey: getV1IndicatorsRsiFxTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.indicators
        .rsi(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1IndicatorsRsiFxTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.rsi>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsRsiFxTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1IndicatorsRsiFxTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1IndicatorsRsiFxTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.rsi>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsRsiFxTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1IndicatorsRsiFxTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1IndicatorsRsiIndicesTickerQueryKey(
  params: Parameters<typeof client.v1.indicators.rsi>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/rsi/{indicesTicker}', params, keyArgs] as const
}

export function getV1IndicatorsRsiIndicesTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.rsi>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1IndicatorsRsiIndicesTickerQueryKey>
  >({
    queryKey: getV1IndicatorsRsiIndicesTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.indicators
        .rsi(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1IndicatorsRsiIndicesTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.rsi>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsRsiIndicesTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1IndicatorsRsiIndicesTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1IndicatorsRsiIndicesTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.rsi>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsRsiIndicesTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1IndicatorsRsiIndicesTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1IndicatorsRsiOptionsTickerQueryKey(
  params: Parameters<typeof client.v1.indicators.rsi>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/rsi/{optionsTicker}', params, keyArgs] as const
}

export function getV1IndicatorsRsiOptionsTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.rsi>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1IndicatorsRsiOptionsTickerQueryKey>
  >({
    queryKey: getV1IndicatorsRsiOptionsTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.indicators
        .rsi(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1IndicatorsRsiOptionsTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.rsi>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsRsiOptionsTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1IndicatorsRsiOptionsTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1IndicatorsRsiOptionsTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.rsi>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsRsiOptionsTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1IndicatorsRsiOptionsTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1IndicatorsRsiStockTickerQueryKey(
  params: Parameters<typeof client.v1.indicators.rsi>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/rsi/{stockTicker}', params, keyArgs] as const
}

export function getV1IndicatorsRsiStockTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.rsi>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1IndicatorsRsiStockTickerQueryKey>
  >({
    queryKey: getV1IndicatorsRsiStockTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.indicators
        .rsi(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1IndicatorsRsiStockTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.rsi>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsRsiStockTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1IndicatorsRsiStockTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1IndicatorsRsiStockTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.rsi>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsRsiStockTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1IndicatorsRsiStockTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1IndicatorsSmaCryptoTickerQueryKey(
  params: Parameters<typeof client.v1.indicators.sma>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/sma/{cryptoTicker}', params, keyArgs] as const
}

export function getV1IndicatorsSmaCryptoTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.sma>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1IndicatorsSmaCryptoTickerQueryKey>
  >({
    queryKey: getV1IndicatorsSmaCryptoTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.indicators
        .sma(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1IndicatorsSmaCryptoTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.sma>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsSmaCryptoTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1IndicatorsSmaCryptoTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1IndicatorsSmaCryptoTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.sma>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsSmaCryptoTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1IndicatorsSmaCryptoTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1IndicatorsSmaFxTickerQueryKey(
  params: Parameters<typeof client.v1.indicators.sma>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/sma/{fxTicker}', params, keyArgs] as const
}

export function getV1IndicatorsSmaFxTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.sma>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1IndicatorsSmaFxTickerQueryKey>
  >({
    queryKey: getV1IndicatorsSmaFxTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.indicators
        .sma(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1IndicatorsSmaFxTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.sma>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsSmaFxTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1IndicatorsSmaFxTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1IndicatorsSmaFxTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.sma>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsSmaFxTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1IndicatorsSmaFxTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1IndicatorsSmaIndicesTickerQueryKey(
  params: Parameters<typeof client.v1.indicators.sma>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/sma/{indicesTicker}', params, keyArgs] as const
}

export function getV1IndicatorsSmaIndicesTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.sma>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1IndicatorsSmaIndicesTickerQueryKey>
  >({
    queryKey: getV1IndicatorsSmaIndicesTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.indicators
        .sma(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1IndicatorsSmaIndicesTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.sma>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsSmaIndicesTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1IndicatorsSmaIndicesTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1IndicatorsSmaIndicesTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.sma>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsSmaIndicesTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1IndicatorsSmaIndicesTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1IndicatorsSmaOptionsTickerQueryKey(
  params: Parameters<typeof client.v1.indicators.sma>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/sma/{optionsTicker}', params, keyArgs] as const
}

export function getV1IndicatorsSmaOptionsTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.sma>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1IndicatorsSmaOptionsTickerQueryKey>
  >({
    queryKey: getV1IndicatorsSmaOptionsTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.indicators
        .sma(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1IndicatorsSmaOptionsTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.sma>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsSmaOptionsTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1IndicatorsSmaOptionsTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1IndicatorsSmaOptionsTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.sma>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsSmaOptionsTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1IndicatorsSmaOptionsTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1IndicatorsSmaStockTickerQueryKey(
  params: Parameters<typeof client.v1.indicators.sma>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/sma/{stockTicker}', params, keyArgs] as const
}

export function getV1IndicatorsSmaStockTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.sma>[0],
  options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1IndicatorsSmaStockTickerQueryKey>
  >({
    queryKey: getV1IndicatorsSmaStockTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.indicators
        .sma(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1IndicatorsSmaStockTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.sma>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsSmaStockTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1IndicatorsSmaStockTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1IndicatorsSmaStockTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.indicators.sma>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndicatorsSmaStockTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1IndicatorsSmaStockTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1LastCryptoFromToQueryKey(
  params: Parameters<typeof client.v1.last.crypto>[0],
  params2: Parameters<ReturnType<typeof client.v1.last.crypto>>[0],
) {
  return ['v1', '/v1/last/crypto/{from}/{to}', params, params2] as const
}

export function getV1LastCryptoFromToQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.last.crypto>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.last.crypto>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.last.crypto>[0],
  params2: Parameters<ReturnType<typeof client.v1.last.crypto>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.last.crypto>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.last.crypto>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LastCryptoFromToQueryKey>
  >({
    queryKey: getV1LastCryptoFromToQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.last
        .crypto(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1LastCryptoFromTo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.last.crypto>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.last.crypto>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.last.crypto>[0],
  params2: Parameters<ReturnType<typeof client.v1.last.crypto>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.last.crypto>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LastCryptoFromToQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.last.crypto>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1LastCryptoFromToQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1LastCryptoFromTo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.last.crypto>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.last.crypto>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.last.crypto>[0],
  params2: Parameters<ReturnType<typeof client.v1.last.crypto>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.last.crypto>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LastCryptoFromToQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.last.crypto>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1LastCryptoFromToQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1LastQuoteCurrenciesFromToQueryKey(
  params: Parameters<typeof client.v1.last_quote.currencies>[0],
  params2: Parameters<ReturnType<typeof client.v1.last_quote.currencies>>[0],
) {
  return ['v1', '/v1/last_quote/currencies/{from}/{to}', params, params2] as const
}

export function getV1LastQuoteCurrenciesFromToQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.last_quote.currencies>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.last_quote.currencies>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.last_quote.currencies>[0],
  params2: Parameters<ReturnType<typeof client.v1.last_quote.currencies>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.last_quote.currencies>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.last_quote.currencies>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LastQuoteCurrenciesFromToQueryKey>
  >({
    queryKey: getV1LastQuoteCurrenciesFromToQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.last_quote
        .currencies(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1LastQuoteCurrenciesFromTo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.last_quote.currencies>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.last_quote.currencies>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.last_quote.currencies>[0],
  params2: Parameters<ReturnType<typeof client.v1.last_quote.currencies>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.last_quote.currencies>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LastQuoteCurrenciesFromToQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.last_quote.currencies>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1LastQuoteCurrenciesFromToQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1LastQuoteCurrenciesFromTo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.last_quote.currencies>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.last_quote.currencies>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.last_quote.currencies>[0],
  params2: Parameters<ReturnType<typeof client.v1.last_quote.currencies>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.last_quote.currencies>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LastQuoteCurrenciesFromToQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.last_quote.currencies>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1LastQuoteCurrenciesFromToQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1MarketstatusNowQueryKey() {
  return ['v1', '/v1/marketstatus/now'] as const
}

export function getV1MarketstatusNowQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.marketstatus.now.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.marketstatus.now.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.marketstatus.now.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.marketstatus.now.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1MarketstatusNowQueryKey>
  >({
    queryKey: getV1MarketstatusNowQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.marketstatus.now.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1MarketstatusNow<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.marketstatus.now.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.marketstatus.now.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.marketstatus.now.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MarketstatusNowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.marketstatus.now.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1MarketstatusNowQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1MarketstatusNow<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.marketstatus.now.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.marketstatus.now.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.marketstatus.now.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MarketstatusNowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.marketstatus.now.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1MarketstatusNowQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1MarketstatusUpcomingQueryKey() {
  return ['v1', '/v1/marketstatus/upcoming'] as const
}

export function getV1MarketstatusUpcomingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.marketstatus.upcoming.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.marketstatus.upcoming.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.marketstatus.upcoming.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.marketstatus.upcoming.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1MarketstatusUpcomingQueryKey>
  >({
    queryKey: getV1MarketstatusUpcomingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.marketstatus.upcoming.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1MarketstatusUpcoming<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.marketstatus.upcoming.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.marketstatus.upcoming.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.marketstatus.upcoming.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MarketstatusUpcomingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.marketstatus.upcoming.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1MarketstatusUpcomingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1MarketstatusUpcoming<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.marketstatus.upcoming.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.marketstatus.upcoming.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.marketstatus.upcoming.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MarketstatusUpcomingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.marketstatus.upcoming.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1MarketstatusUpcomingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1OpenCloseCryptoFromToDateQueryKey(
  params: Parameters<(typeof client.v1)['open-close']['crypto']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['open-close']['crypto']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client.v1)['open-close']['crypto']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']['crypto']>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/open-close/crypto/{from}/{to}/{date}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getV1OpenCloseCryptoFromToDateQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']['crypto']>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']['crypto']>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['open-close']['crypto']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['open-close']['crypto']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client.v1)['open-close']['crypto']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']['crypto']>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']['crypto']>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OpenCloseCryptoFromToDateQueryKey>
  >({
    queryKey: getV1OpenCloseCryptoFromToDateQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['open-close']
        .crypto(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OpenCloseCryptoFromToDate<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']['crypto']>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']['crypto']>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['open-close']['crypto']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['open-close']['crypto']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client.v1)['open-close']['crypto']>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']['crypto']>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OpenCloseCryptoFromToDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']['crypto']>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OpenCloseCryptoFromToDateQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OpenCloseCryptoFromToDate<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']['crypto']>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']['crypto']>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['open-close']['crypto']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['open-close']['crypto']>>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client.v1)['open-close']['crypto']>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']['crypto']>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OpenCloseCryptoFromToDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']['crypto']>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OpenCloseCryptoFromToDateQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OpenCloseIndicesTickerDateQueryKey(
  params: Parameters<(typeof client.v1)['open-close']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['open-close']>>[0],
) {
  return ['v1', '/v1/open-close/{indicesTicker}/{date}', params, params2] as const
}

export function getV1OpenCloseIndicesTickerDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['open-close']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['open-close']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OpenCloseIndicesTickerDateQueryKey>
  >({
    queryKey: getV1OpenCloseIndicesTickerDateQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['open-close'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1OpenCloseIndicesTickerDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['open-close']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['open-close']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OpenCloseIndicesTickerDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OpenCloseIndicesTickerDateQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OpenCloseIndicesTickerDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['open-close']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['open-close']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OpenCloseIndicesTickerDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OpenCloseIndicesTickerDateQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OpenCloseOptionsTickerDateQueryKey(
  params: Parameters<(typeof client.v1)['open-close']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['open-close']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/open-close/{optionsTicker}/{date}', params, params2, keyArgs] as const
}

export function getV1OpenCloseOptionsTickerDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['open-close']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['open-close']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OpenCloseOptionsTickerDateQueryKey>
  >({
    queryKey: getV1OpenCloseOptionsTickerDateQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['open-close'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1OpenCloseOptionsTickerDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['open-close']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['open-close']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OpenCloseOptionsTickerDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OpenCloseOptionsTickerDateQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OpenCloseOptionsTickerDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['open-close']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['open-close']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OpenCloseOptionsTickerDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OpenCloseOptionsTickerDateQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OpenCloseStocksTickerDateQueryKey(
  params: Parameters<(typeof client.v1)['open-close']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['open-close']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/open-close/{stocksTicker}/{date}', params, params2, keyArgs] as const
}

export function getV1OpenCloseStocksTickerDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['open-close']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['open-close']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OpenCloseStocksTickerDateQueryKey>
  >({
    queryKey: getV1OpenCloseStocksTickerDateQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['open-close'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1OpenCloseStocksTickerDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['open-close']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['open-close']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OpenCloseStocksTickerDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OpenCloseStocksTickerDateQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OpenCloseStocksTickerDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['open-close']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['open-close']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OpenCloseStocksTickerDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OpenCloseStocksTickerDateQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ReferenceIposQueryKey(
  options?: Parameters<typeof client.v1.reference.ipos.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/reference/ipos', keyArgs] as const
}

export function getV1ReferenceIposQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.reference.ipos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reference.ipos.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.reference.ipos.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.reference.ipos.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ReferenceIposQueryKey>
  >({
    queryKey: getV1ReferenceIposQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.reference.ipos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ReferenceIpos<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.reference.ipos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reference.ipos.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.reference.ipos.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ReferenceIposQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.reference.ipos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ReferenceIposQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ReferenceIpos<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.reference.ipos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reference.ipos.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.reference.ipos.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ReferenceIposQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.reference.ipos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ReferenceIposQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1ReferenceSecFilingsQueryKey(
  options?: Parameters<typeof client.v1.reference.sec.filings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/reference/sec/filings', keyArgs] as const
}

export function getV1ReferenceSecFilingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.reference.sec.filings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reference.sec.filings.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.reference.sec.filings.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.reference.sec.filings.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ReferenceSecFilingsQueryKey>
  >({
    queryKey: getV1ReferenceSecFilingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.reference.sec.filings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ReferenceSecFilings<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.reference.sec.filings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reference.sec.filings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.reference.sec.filings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ReferenceSecFilingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.reference.sec.filings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ReferenceSecFilingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ReferenceSecFilings<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.reference.sec.filings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reference.sec.filings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.reference.sec.filings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ReferenceSecFilingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.reference.sec.filings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ReferenceSecFilingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1ReferenceSecFilingsFilingIdQueryKey(
  params: Parameters<typeof client.v1.reference.sec.filings>[0],
) {
  return ['v1', '/v1/reference/sec/filings/{filing_id}', params] as const
}

export function getV1ReferenceSecFilingsFilingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reference.sec.filings>[0],
  options?: Parameters<ReturnType<typeof client.v1.reference.sec.filings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ReferenceSecFilingsFilingIdQueryKey>
  >({
    queryKey: getV1ReferenceSecFilingsFilingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.reference.sec
        .filings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ReferenceSecFilingsFilingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reference.sec.filings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ReferenceSecFilingsFilingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.reference.sec.filings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ReferenceSecFilingsFilingIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ReferenceSecFilingsFilingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reference.sec.filings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ReferenceSecFilingsFilingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.reference.sec.filings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ReferenceSecFilingsFilingIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ReferenceSecFilingsFilingIdFilesQueryKey(
  params: Parameters<typeof client.v1.reference.sec.filings>[0],
  options?: Parameters<ReturnType<typeof client.v1.reference.sec.filings>['files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/reference/sec/filings/{filing_id}/files', params, keyArgs] as const
}

export function getV1ReferenceSecFilingsFilingIdFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['files']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reference.sec.filings>[0],
  options?: Parameters<ReturnType<typeof client.v1.reference.sec.filings>['files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ReferenceSecFilingsFilingIdFilesQueryKey>
  >({
    queryKey: getV1ReferenceSecFilingsFilingIdFilesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.reference.sec
        .filings(params)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ReferenceSecFilingsFilingIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['files']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reference.sec.filings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ReferenceSecFilingsFilingIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.reference.sec.filings>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ReferenceSecFilingsFilingIdFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ReferenceSecFilingsFilingIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['files']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reference.sec.filings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ReferenceSecFilingsFilingIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.reference.sec.filings>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ReferenceSecFilingsFilingIdFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ReferenceSecFilingsFilingIdFilesFileIdQueryKey(
  params: Parameters<typeof client.v1.reference.sec.filings>[0],
  params2: Parameters<ReturnType<typeof client.v1.reference.sec.filings>['files']>[0],
) {
  return ['v1', '/v1/reference/sec/filings/{filing_id}/files/{file_id}', params, params2] as const
}

export function getV1ReferenceSecFilingsFilingIdFilesFileIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['files']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reference.sec.filings>[0],
  params2: Parameters<ReturnType<typeof client.v1.reference.sec.filings>['files']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['files']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['files']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ReferenceSecFilingsFilingIdFilesFileIdQueryKey>
  >({
    queryKey: getV1ReferenceSecFilingsFilingIdFilesFileIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.reference.sec
        .filings(params)
        .files(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ReferenceSecFilingsFilingIdFilesFileId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['files']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reference.sec.filings>[0],
  params2: Parameters<ReturnType<typeof client.v1.reference.sec.filings>['files']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['files']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ReferenceSecFilingsFilingIdFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['files']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ReferenceSecFilingsFilingIdFilesFileIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ReferenceSecFilingsFilingIdFilesFileId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['files']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reference.sec.filings>[0],
  params2: Parameters<ReturnType<typeof client.v1.reference.sec.filings>['files']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['files']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ReferenceSecFilingsFilingIdFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['files']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ReferenceSecFilingsFilingIdFilesFileIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1RelatedCompaniesTickerQueryKey(
  params: Parameters<(typeof client.v1)['related-companies']>[0],
) {
  return ['v1', '/v1/related-companies/{ticker}', params] as const
}

export function getV1RelatedCompaniesTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['related-companies']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['related-companies']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['related-companies']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['related-companies']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['related-companies']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RelatedCompaniesTickerQueryKey>
  >({
    queryKey: getV1RelatedCompaniesTickerQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['related-companies'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1RelatedCompaniesTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['related-companies']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['related-companies']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['related-companies']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['related-companies']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RelatedCompaniesTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['related-companies']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1RelatedCompaniesTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1RelatedCompaniesTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['related-companies']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['related-companies']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['related-companies']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['related-companies']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RelatedCompaniesTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['related-companies']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1RelatedCompaniesTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2AggsGroupedLocaleGlobalMarketCryptoDateQueryKey(
  params: Parameters<typeof client.v2.aggs.grouped.locale.global.market.crypto>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.aggs.grouped.locale.global.market.crypto>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/aggs/grouped/locale/global/market/crypto/{date}', params, keyArgs] as const
}

export function getV2AggsGroupedLocaleGlobalMarketCryptoDateQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.global.market.crypto>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.global.market.crypto>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.grouped.locale.global.market.crypto>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.aggs.grouped.locale.global.market.crypto>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.global.market.crypto>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AggsGroupedLocaleGlobalMarketCryptoDateQueryKey>
  >({
    queryKey: getV2AggsGroupedLocaleGlobalMarketCryptoDateQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.aggs.grouped.locale.global.market
        .crypto(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2AggsGroupedLocaleGlobalMarketCryptoDate<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.global.market.crypto>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.global.market.crypto>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.grouped.locale.global.market.crypto>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.global.market.crypto>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AggsGroupedLocaleGlobalMarketCryptoDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.aggs.grouped.locale.global.market.crypto>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2AggsGroupedLocaleGlobalMarketCryptoDateQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2AggsGroupedLocaleGlobalMarketCryptoDate<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.global.market.crypto>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.global.market.crypto>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.grouped.locale.global.market.crypto>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.global.market.crypto>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AggsGroupedLocaleGlobalMarketCryptoDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.aggs.grouped.locale.global.market.crypto>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2AggsGroupedLocaleGlobalMarketCryptoDateQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2AggsGroupedLocaleGlobalMarketFxDateQueryKey(
  params: Parameters<typeof client.v2.aggs.grouped.locale.global.market.fx>[0],
  options?: Parameters<ReturnType<typeof client.v2.aggs.grouped.locale.global.market.fx>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/aggs/grouped/locale/global/market/fx/{date}', params, keyArgs] as const
}

export function getV2AggsGroupedLocaleGlobalMarketFxDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.global.market.fx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.global.market.fx>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.grouped.locale.global.market.fx>[0],
  options?: Parameters<ReturnType<typeof client.v2.aggs.grouped.locale.global.market.fx>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.global.market.fx>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AggsGroupedLocaleGlobalMarketFxDateQueryKey>
  >({
    queryKey: getV2AggsGroupedLocaleGlobalMarketFxDateQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.aggs.grouped.locale.global.market
        .fx(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2AggsGroupedLocaleGlobalMarketFxDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.global.market.fx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.global.market.fx>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.grouped.locale.global.market.fx>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.global.market.fx>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AggsGroupedLocaleGlobalMarketFxDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.aggs.grouped.locale.global.market.fx>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2AggsGroupedLocaleGlobalMarketFxDateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2AggsGroupedLocaleGlobalMarketFxDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.global.market.fx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.global.market.fx>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.grouped.locale.global.market.fx>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.global.market.fx>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AggsGroupedLocaleGlobalMarketFxDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.aggs.grouped.locale.global.market.fx>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2AggsGroupedLocaleGlobalMarketFxDateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2AggsGroupedLocaleUsMarketStocksDateQueryKey(
  params: Parameters<typeof client.v2.aggs.grouped.locale.us.market.stocks>[0],
  options?: Parameters<ReturnType<typeof client.v2.aggs.grouped.locale.us.market.stocks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/aggs/grouped/locale/us/market/stocks/{date}', params, keyArgs] as const
}

export function getV2AggsGroupedLocaleUsMarketStocksDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.us.market.stocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.us.market.stocks>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.grouped.locale.us.market.stocks>[0],
  options?: Parameters<ReturnType<typeof client.v2.aggs.grouped.locale.us.market.stocks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.us.market.stocks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AggsGroupedLocaleUsMarketStocksDateQueryKey>
  >({
    queryKey: getV2AggsGroupedLocaleUsMarketStocksDateQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.aggs.grouped.locale.us.market
        .stocks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2AggsGroupedLocaleUsMarketStocksDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.us.market.stocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.us.market.stocks>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.grouped.locale.us.market.stocks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.us.market.stocks>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AggsGroupedLocaleUsMarketStocksDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.aggs.grouped.locale.us.market.stocks>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2AggsGroupedLocaleUsMarketStocksDateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2AggsGroupedLocaleUsMarketStocksDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.us.market.stocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.us.market.stocks>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.grouped.locale.us.market.stocks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.us.market.stocks>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AggsGroupedLocaleUsMarketStocksDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.aggs.grouped.locale.us.market.stocks>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2AggsGroupedLocaleUsMarketStocksDateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2AggsTickerCryptoTickerPrevQueryKey(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  options?: Parameters<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/aggs/ticker/{cryptoTicker}/prev', params, keyArgs] as const
}

export function getV2AggsTickerCryptoTickerPrevQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  options?: Parameters<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AggsTickerCryptoTickerPrevQueryKey>
  >({
    queryKey: getV2AggsTickerCryptoTickerPrevQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.aggs
        .ticker(params)
        .prev.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2AggsTickerCryptoTickerPrev<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AggsTickerCryptoTickerPrevQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2AggsTickerCryptoTickerPrevQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2AggsTickerCryptoTickerPrev<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AggsTickerCryptoTickerPrevQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2AggsTickerCryptoTickerPrevQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2AggsTickerCryptoTickerRangeMultiplierTimespanFromToQueryKey(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  params2: Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/aggs/ticker/{cryptoTicker}/range/{multiplier}/{timespan}/{from}/{to}',
    params,
    params2,
    params3,
    params4,
    params5,
    keyArgs,
  ] as const
}

export function getV2AggsTickerCryptoTickerRangeMultiplierTimespanFromToQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  params2: Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AggsTickerCryptoTickerRangeMultiplierTimespanFromToQueryKey>
  >({
    queryKey: getV2AggsTickerCryptoTickerRangeMultiplierTimespanFromToQueryKey(
      params,
      params2,
      params3,
      params4,
      params5,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.aggs
        .ticker(params)
        .range(params2)(params3)(params4)(params5)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2AggsTickerCryptoTickerRangeMultiplierTimespanFromTo<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  params2: Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AggsTickerCryptoTickerRangeMultiplierTimespanFromToQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2AggsTickerCryptoTickerRangeMultiplierTimespanFromToQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        params5,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2AggsTickerCryptoTickerRangeMultiplierTimespanFromTo<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  params2: Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AggsTickerCryptoTickerRangeMultiplierTimespanFromToQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2AggsTickerCryptoTickerRangeMultiplierTimespanFromToQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        params5,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2AggsTickerForexTickerPrevQueryKey(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  options?: Parameters<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/aggs/ticker/{forexTicker}/prev', params, keyArgs] as const
}

export function getV2AggsTickerForexTickerPrevQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  options?: Parameters<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AggsTickerForexTickerPrevQueryKey>
  >({
    queryKey: getV2AggsTickerForexTickerPrevQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.aggs
        .ticker(params)
        .prev.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2AggsTickerForexTickerPrev<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AggsTickerForexTickerPrevQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2AggsTickerForexTickerPrevQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2AggsTickerForexTickerPrev<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AggsTickerForexTickerPrevQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2AggsTickerForexTickerPrevQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2AggsTickerForexTickerRangeMultiplierTimespanFromToQueryKey(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  params2: Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/aggs/ticker/{forexTicker}/range/{multiplier}/{timespan}/{from}/{to}',
    params,
    params2,
    params3,
    params4,
    params5,
    keyArgs,
  ] as const
}

export function getV2AggsTickerForexTickerRangeMultiplierTimespanFromToQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  params2: Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AggsTickerForexTickerRangeMultiplierTimespanFromToQueryKey>
  >({
    queryKey: getV2AggsTickerForexTickerRangeMultiplierTimespanFromToQueryKey(
      params,
      params2,
      params3,
      params4,
      params5,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.aggs
        .ticker(params)
        .range(params2)(params3)(params4)(params5)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2AggsTickerForexTickerRangeMultiplierTimespanFromTo<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  params2: Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AggsTickerForexTickerRangeMultiplierTimespanFromToQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2AggsTickerForexTickerRangeMultiplierTimespanFromToQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        params5,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2AggsTickerForexTickerRangeMultiplierTimespanFromTo<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  params2: Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AggsTickerForexTickerRangeMultiplierTimespanFromToQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2AggsTickerForexTickerRangeMultiplierTimespanFromToQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        params5,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2AggsTickerIndicesTickerPrevQueryKey(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
) {
  return ['v2', '/v2/aggs/ticker/{indicesTicker}/prev', params] as const
}

export function getV2AggsTickerIndicesTickerPrevQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  options?: Parameters<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AggsTickerIndicesTickerPrevQueryKey>
  >({
    queryKey: getV2AggsTickerIndicesTickerPrevQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.aggs
        .ticker(params)
        .prev.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2AggsTickerIndicesTickerPrev<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AggsTickerIndicesTickerPrevQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2AggsTickerIndicesTickerPrevQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2AggsTickerIndicesTickerPrev<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AggsTickerIndicesTickerPrevQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2AggsTickerIndicesTickerPrevQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2AggsTickerIndicesTickerRangeMultiplierTimespanFromToQueryKey(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  params2: Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/aggs/ticker/{indicesTicker}/range/{multiplier}/{timespan}/{from}/{to}',
    params,
    params2,
    params3,
    params4,
    params5,
    keyArgs,
  ] as const
}

export function getV2AggsTickerIndicesTickerRangeMultiplierTimespanFromToQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  params2: Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AggsTickerIndicesTickerRangeMultiplierTimespanFromToQueryKey>
  >({
    queryKey: getV2AggsTickerIndicesTickerRangeMultiplierTimespanFromToQueryKey(
      params,
      params2,
      params3,
      params4,
      params5,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.aggs
        .ticker(params)
        .range(params2)(params3)(params4)(params5)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2AggsTickerIndicesTickerRangeMultiplierTimespanFromTo<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  params2: Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AggsTickerIndicesTickerRangeMultiplierTimespanFromToQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2AggsTickerIndicesTickerRangeMultiplierTimespanFromToQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        params5,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2AggsTickerIndicesTickerRangeMultiplierTimespanFromTo<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  params2: Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AggsTickerIndicesTickerRangeMultiplierTimespanFromToQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2AggsTickerIndicesTickerRangeMultiplierTimespanFromToQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        params5,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2AggsTickerOptionsTickerPrevQueryKey(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  options?: Parameters<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/aggs/ticker/{optionsTicker}/prev', params, keyArgs] as const
}

export function getV2AggsTickerOptionsTickerPrevQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  options?: Parameters<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AggsTickerOptionsTickerPrevQueryKey>
  >({
    queryKey: getV2AggsTickerOptionsTickerPrevQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.aggs
        .ticker(params)
        .prev.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2AggsTickerOptionsTickerPrev<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AggsTickerOptionsTickerPrevQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2AggsTickerOptionsTickerPrevQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2AggsTickerOptionsTickerPrev<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AggsTickerOptionsTickerPrevQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2AggsTickerOptionsTickerPrevQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2AggsTickerOptionsTickerRangeMultiplierTimespanFromToQueryKey(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  params2: Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/aggs/ticker/{optionsTicker}/range/{multiplier}/{timespan}/{from}/{to}',
    params,
    params2,
    params3,
    params4,
    params5,
    keyArgs,
  ] as const
}

export function getV2AggsTickerOptionsTickerRangeMultiplierTimespanFromToQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  params2: Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AggsTickerOptionsTickerRangeMultiplierTimespanFromToQueryKey>
  >({
    queryKey: getV2AggsTickerOptionsTickerRangeMultiplierTimespanFromToQueryKey(
      params,
      params2,
      params3,
      params4,
      params5,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.aggs
        .ticker(params)
        .range(params2)(params3)(params4)(params5)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2AggsTickerOptionsTickerRangeMultiplierTimespanFromTo<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  params2: Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AggsTickerOptionsTickerRangeMultiplierTimespanFromToQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2AggsTickerOptionsTickerRangeMultiplierTimespanFromToQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        params5,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2AggsTickerOptionsTickerRangeMultiplierTimespanFromTo<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  params2: Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AggsTickerOptionsTickerRangeMultiplierTimespanFromToQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2AggsTickerOptionsTickerRangeMultiplierTimespanFromToQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        params5,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2AggsTickerStocksTickerPrevQueryKey(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  options?: Parameters<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/aggs/ticker/{stocksTicker}/prev', params, keyArgs] as const
}

export function getV2AggsTickerStocksTickerPrevQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  options?: Parameters<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AggsTickerStocksTickerPrevQueryKey>
  >({
    queryKey: getV2AggsTickerStocksTickerPrevQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.aggs
        .ticker(params)
        .prev.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2AggsTickerStocksTickerPrev<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AggsTickerStocksTickerPrevQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2AggsTickerStocksTickerPrevQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2AggsTickerStocksTickerPrev<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AggsTickerStocksTickerPrevQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2AggsTickerStocksTickerPrevQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2AggsTickerStocksTickerRangeMultiplierTimespanFromToQueryKey(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  params2: Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/aggs/ticker/{stocksTicker}/range/{multiplier}/{timespan}/{from}/{to}',
    params,
    params2,
    params3,
    params4,
    params5,
    keyArgs,
  ] as const
}

export function getV2AggsTickerStocksTickerRangeMultiplierTimespanFromToQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  params2: Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AggsTickerStocksTickerRangeMultiplierTimespanFromToQueryKey>
  >({
    queryKey: getV2AggsTickerStocksTickerRangeMultiplierTimespanFromToQueryKey(
      params,
      params2,
      params3,
      params4,
      params5,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.aggs
        .ticker(params)
        .range(params2)(params3)(params4)(params5)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2AggsTickerStocksTickerRangeMultiplierTimespanFromTo<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  params2: Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AggsTickerStocksTickerRangeMultiplierTimespanFromToQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2AggsTickerStocksTickerRangeMultiplierTimespanFromToQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        params5,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2AggsTickerStocksTickerRangeMultiplierTimespanFromTo<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.aggs.ticker>[0],
  params2: Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AggsTickerStocksTickerRangeMultiplierTimespanFromToQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2AggsTickerStocksTickerRangeMultiplierTimespanFromToQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        params5,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2LastNbboStocksTickerQueryKey(
  params: Parameters<typeof client.v2.last.nbbo>[0],
) {
  return ['v2', '/v2/last/nbbo/{stocksTicker}', params] as const
}

export function getV2LastNbboStocksTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.last.nbbo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.last.nbbo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.last.nbbo>[0],
  options?: Parameters<ReturnType<typeof client.v2.last.nbbo>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.last.nbbo>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LastNbboStocksTickerQueryKey>
  >({
    queryKey: getV2LastNbboStocksTickerQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.last
        .nbbo(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2LastNbboStocksTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.last.nbbo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.last.nbbo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.last.nbbo>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.last.nbbo>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LastNbboStocksTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.last.nbbo>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2LastNbboStocksTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2LastNbboStocksTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.last.nbbo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.last.nbbo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.last.nbbo>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.last.nbbo>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LastNbboStocksTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.last.nbbo>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2LastNbboStocksTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2LastTradeOptionsTickerQueryKey(
  params: Parameters<typeof client.v2.last.trade>[0],
) {
  return ['v2', '/v2/last/trade/{optionsTicker}', params] as const
}

export function getV2LastTradeOptionsTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.last.trade>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.last.trade>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.last.trade>[0],
  options?: Parameters<ReturnType<typeof client.v2.last.trade>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.last.trade>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LastTradeOptionsTickerQueryKey>
  >({
    queryKey: getV2LastTradeOptionsTickerQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.last
        .trade(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2LastTradeOptionsTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.last.trade>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.last.trade>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.last.trade>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.last.trade>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LastTradeOptionsTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.last.trade>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2LastTradeOptionsTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2LastTradeOptionsTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.last.trade>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.last.trade>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.last.trade>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.last.trade>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LastTradeOptionsTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.last.trade>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2LastTradeOptionsTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2LastTradeStocksTickerQueryKey(
  params: Parameters<typeof client.v2.last.trade>[0],
) {
  return ['v2', '/v2/last/trade/{stocksTicker}', params] as const
}

export function getV2LastTradeStocksTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.last.trade>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.last.trade>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.last.trade>[0],
  options?: Parameters<ReturnType<typeof client.v2.last.trade>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.last.trade>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LastTradeStocksTickerQueryKey>
  >({
    queryKey: getV2LastTradeStocksTickerQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.last
        .trade(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2LastTradeStocksTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.last.trade>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.last.trade>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.last.trade>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.last.trade>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LastTradeStocksTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.last.trade>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2LastTradeStocksTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2LastTradeStocksTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.last.trade>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.last.trade>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.last.trade>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.last.trade>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LastTradeStocksTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.last.trade>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2LastTradeStocksTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ReferenceNewsQueryKey(
  options?: Parameters<typeof client.v2.reference.news.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/reference/news', keyArgs] as const
}

export function getV2ReferenceNewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.reference.news.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.reference.news.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.reference.news.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.reference.news.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ReferenceNewsQueryKey>
  >({
    queryKey: getV2ReferenceNewsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.reference.news.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ReferenceNews<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.reference.news.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.reference.news.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.reference.news.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ReferenceNewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.reference.news.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ReferenceNewsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ReferenceNews<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.reference.news.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.reference.news.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.reference.news.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ReferenceNewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.reference.news.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ReferenceNewsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2SnapshotLocaleGlobalMarketsCryptoTickersQueryKey(
  options?: Parameters<typeof client.v2.snapshot.locale.global.markets.crypto.tickers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/snapshot/locale/global/markets/crypto/tickers', keyArgs] as const
}

export function getV2SnapshotLocaleGlobalMarketsCryptoTickersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers.get>
    >['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.snapshot.locale.global.markets.crypto.tickers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SnapshotLocaleGlobalMarketsCryptoTickersQueryKey>
  >({
    queryKey: getV2SnapshotLocaleGlobalMarketsCryptoTickersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.snapshot.locale.global.markets.crypto.tickers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2SnapshotLocaleGlobalMarketsCryptoTickers<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SnapshotLocaleGlobalMarketsCryptoTickersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.snapshot.locale.global.markets.crypto.tickers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2SnapshotLocaleGlobalMarketsCryptoTickersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SnapshotLocaleGlobalMarketsCryptoTickers<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SnapshotLocaleGlobalMarketsCryptoTickersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.snapshot.locale.global.markets.crypto.tickers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SnapshotLocaleGlobalMarketsCryptoTickersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerQueryKey(
  params: Parameters<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>[0],
) {
  return ['v2', '/v2/snapshot/locale/global/markets/crypto/tickers/{ticker}', params] as const
}

export function getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerQueryKey>
  >({
    queryKey: getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.snapshot.locale.global.markets.crypto
        .tickers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2SnapshotLocaleGlobalMarketsCryptoTickersTicker<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SnapshotLocaleGlobalMarketsCryptoTickersTicker<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerBookQueryKey(
  params: Parameters<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>[0],
) {
  return ['v2', '/v2/snapshot/locale/global/markets/crypto/tickers/{ticker}/book', params] as const
}

export function getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerBookQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>['book']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>['book']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>['book']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>['book']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerBookQueryKey>
  >({
    queryKey: getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerBookQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.snapshot.locale.global.markets.crypto
        .tickers(params)
        .book.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2SnapshotLocaleGlobalMarketsCryptoTickersTickerBook<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>['book']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>['book']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v2.snapshot.locale.global.markets.crypto.tickers
              >['book']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerBookQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>['book']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerBookQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SnapshotLocaleGlobalMarketsCryptoTickersTickerBook<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>['book']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>['book']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v2.snapshot.locale.global.markets.crypto.tickers
              >['book']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerBookQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>['book']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerBookQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2SnapshotLocaleGlobalMarketsCryptoDirectionQueryKey(
  params: Parameters<typeof client.v2.snapshot.locale.global.markets.crypto>[0],
) {
  return ['v2', '/v2/snapshot/locale/global/markets/crypto/{direction}', params] as const
}

export function getV2SnapshotLocaleGlobalMarketsCryptoDirectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.snapshot.locale.global.markets.crypto>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SnapshotLocaleGlobalMarketsCryptoDirectionQueryKey>
  >({
    queryKey: getV2SnapshotLocaleGlobalMarketsCryptoDirectionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.snapshot.locale.global.markets
        .crypto(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2SnapshotLocaleGlobalMarketsCryptoDirection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.snapshot.locale.global.markets.crypto>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SnapshotLocaleGlobalMarketsCryptoDirectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2SnapshotLocaleGlobalMarketsCryptoDirectionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SnapshotLocaleGlobalMarketsCryptoDirection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.snapshot.locale.global.markets.crypto>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SnapshotLocaleGlobalMarketsCryptoDirectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SnapshotLocaleGlobalMarketsCryptoDirectionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2SnapshotLocaleGlobalMarketsForexTickersQueryKey(
  options?: Parameters<typeof client.v2.snapshot.locale.global.markets.forex.tickers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/snapshot/locale/global/markets/forex/tickers', keyArgs] as const
}

export function getV2SnapshotLocaleGlobalMarketsForexTickersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex.tickers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex.tickers.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.snapshot.locale.global.markets.forex.tickers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex.tickers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SnapshotLocaleGlobalMarketsForexTickersQueryKey>
  >({
    queryKey: getV2SnapshotLocaleGlobalMarketsForexTickersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.snapshot.locale.global.markets.forex.tickers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2SnapshotLocaleGlobalMarketsForexTickers<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex.tickers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex.tickers.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex.tickers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SnapshotLocaleGlobalMarketsForexTickersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.snapshot.locale.global.markets.forex.tickers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2SnapshotLocaleGlobalMarketsForexTickersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SnapshotLocaleGlobalMarketsForexTickers<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex.tickers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex.tickers.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex.tickers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SnapshotLocaleGlobalMarketsForexTickersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.snapshot.locale.global.markets.forex.tickers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SnapshotLocaleGlobalMarketsForexTickersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2SnapshotLocaleGlobalMarketsForexTickersTickerQueryKey(
  params: Parameters<typeof client.v2.snapshot.locale.global.markets.forex.tickers>[0],
) {
  return ['v2', '/v2/snapshot/locale/global/markets/forex/tickers/{ticker}', params] as const
}

export function getV2SnapshotLocaleGlobalMarketsForexTickersTickerQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex.tickers>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex.tickers>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.snapshot.locale.global.markets.forex.tickers>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.snapshot.locale.global.markets.forex.tickers>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex.tickers>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SnapshotLocaleGlobalMarketsForexTickersTickerQueryKey>
  >({
    queryKey: getV2SnapshotLocaleGlobalMarketsForexTickersTickerQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.snapshot.locale.global.markets.forex
        .tickers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2SnapshotLocaleGlobalMarketsForexTickersTicker<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex.tickers>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex.tickers>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.snapshot.locale.global.markets.forex.tickers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.snapshot.locale.global.markets.forex.tickers>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SnapshotLocaleGlobalMarketsForexTickersTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.snapshot.locale.global.markets.forex.tickers>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2SnapshotLocaleGlobalMarketsForexTickersTickerQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SnapshotLocaleGlobalMarketsForexTickersTicker<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex.tickers>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex.tickers>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.snapshot.locale.global.markets.forex.tickers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.snapshot.locale.global.markets.forex.tickers>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SnapshotLocaleGlobalMarketsForexTickersTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.snapshot.locale.global.markets.forex.tickers>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SnapshotLocaleGlobalMarketsForexTickersTickerQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2SnapshotLocaleGlobalMarketsForexDirectionQueryKey(
  params: Parameters<typeof client.v2.snapshot.locale.global.markets.forex>[0],
) {
  return ['v2', '/v2/snapshot/locale/global/markets/forex/{direction}', params] as const
}

export function getV2SnapshotLocaleGlobalMarketsForexDirectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.snapshot.locale.global.markets.forex>[0],
  options?: Parameters<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SnapshotLocaleGlobalMarketsForexDirectionQueryKey>
  >({
    queryKey: getV2SnapshotLocaleGlobalMarketsForexDirectionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.snapshot.locale.global.markets
        .forex(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2SnapshotLocaleGlobalMarketsForexDirection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.snapshot.locale.global.markets.forex>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SnapshotLocaleGlobalMarketsForexDirectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.snapshot.locale.global.markets.forex>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2SnapshotLocaleGlobalMarketsForexDirectionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SnapshotLocaleGlobalMarketsForexDirection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.snapshot.locale.global.markets.forex>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SnapshotLocaleGlobalMarketsForexDirectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.snapshot.locale.global.markets.forex>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SnapshotLocaleGlobalMarketsForexDirectionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2SnapshotLocaleUsMarketsStocksTickersQueryKey(
  options?: Parameters<typeof client.v2.snapshot.locale.us.markets.stocks.tickers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/snapshot/locale/us/markets/stocks/tickers', keyArgs] as const
}

export function getV2SnapshotLocaleUsMarketsStocksTickersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks.tickers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks.tickers.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.snapshot.locale.us.markets.stocks.tickers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks.tickers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SnapshotLocaleUsMarketsStocksTickersQueryKey>
  >({
    queryKey: getV2SnapshotLocaleUsMarketsStocksTickersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.snapshot.locale.us.markets.stocks.tickers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2SnapshotLocaleUsMarketsStocksTickers<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks.tickers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks.tickers.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks.tickers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SnapshotLocaleUsMarketsStocksTickersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.snapshot.locale.us.markets.stocks.tickers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2SnapshotLocaleUsMarketsStocksTickersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SnapshotLocaleUsMarketsStocksTickers<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks.tickers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks.tickers.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks.tickers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SnapshotLocaleUsMarketsStocksTickersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.snapshot.locale.us.markets.stocks.tickers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SnapshotLocaleUsMarketsStocksTickersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2SnapshotLocaleUsMarketsStocksTickersStocksTickerQueryKey(
  params: Parameters<typeof client.v2.snapshot.locale.us.markets.stocks.tickers>[0],
) {
  return ['v2', '/v2/snapshot/locale/us/markets/stocks/tickers/{stocksTicker}', params] as const
}

export function getV2SnapshotLocaleUsMarketsStocksTickersStocksTickerQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks.tickers>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks.tickers>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.snapshot.locale.us.markets.stocks.tickers>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks.tickers>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks.tickers>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SnapshotLocaleUsMarketsStocksTickersStocksTickerQueryKey>
  >({
    queryKey: getV2SnapshotLocaleUsMarketsStocksTickersStocksTickerQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.snapshot.locale.us.markets.stocks
        .tickers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2SnapshotLocaleUsMarketsStocksTickersStocksTicker<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks.tickers>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks.tickers>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.snapshot.locale.us.markets.stocks.tickers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks.tickers>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SnapshotLocaleUsMarketsStocksTickersStocksTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks.tickers>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2SnapshotLocaleUsMarketsStocksTickersStocksTickerQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SnapshotLocaleUsMarketsStocksTickersStocksTicker<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks.tickers>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks.tickers>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.snapshot.locale.us.markets.stocks.tickers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks.tickers>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SnapshotLocaleUsMarketsStocksTickersStocksTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks.tickers>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SnapshotLocaleUsMarketsStocksTickersStocksTickerQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2SnapshotLocaleUsMarketsStocksDirectionQueryKey(
  params: Parameters<typeof client.v2.snapshot.locale.us.markets.stocks>[0],
  options?: Parameters<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/snapshot/locale/us/markets/stocks/{direction}', params, keyArgs] as const
}

export function getV2SnapshotLocaleUsMarketsStocksDirectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.snapshot.locale.us.markets.stocks>[0],
  options?: Parameters<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SnapshotLocaleUsMarketsStocksDirectionQueryKey>
  >({
    queryKey: getV2SnapshotLocaleUsMarketsStocksDirectionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.snapshot.locale.us.markets
        .stocks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2SnapshotLocaleUsMarketsStocksDirection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.snapshot.locale.us.markets.stocks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SnapshotLocaleUsMarketsStocksDirectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2SnapshotLocaleUsMarketsStocksDirectionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SnapshotLocaleUsMarketsStocksDirection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.snapshot.locale.us.markets.stocks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SnapshotLocaleUsMarketsStocksDirectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SnapshotLocaleUsMarketsStocksDirectionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2TicksStocksNbboTickerDateQueryKey(
  params: Parameters<typeof client.v2.ticks.stocks.nbbo>[0],
  params2: Parameters<ReturnType<typeof client.v2.ticks.stocks.nbbo>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.ticks.stocks.nbbo>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/ticks/stocks/nbbo/{ticker}/{date}', params, params2, keyArgs] as const
}

export function getV2TicksStocksNbboTickerDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.ticks.stocks.nbbo>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.ticks.stocks.nbbo>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.ticks.stocks.nbbo>[0],
  params2: Parameters<ReturnType<typeof client.v2.ticks.stocks.nbbo>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.ticks.stocks.nbbo>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.ticks.stocks.nbbo>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2TicksStocksNbboTickerDateQueryKey>
  >({
    queryKey: getV2TicksStocksNbboTickerDateQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.ticks.stocks
        .nbbo(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2TicksStocksNbboTickerDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.ticks.stocks.nbbo>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.ticks.stocks.nbbo>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.ticks.stocks.nbbo>[0],
  params2: Parameters<ReturnType<typeof client.v2.ticks.stocks.nbbo>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.ticks.stocks.nbbo>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TicksStocksNbboTickerDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.ticks.stocks.nbbo>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2TicksStocksNbboTickerDateQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2TicksStocksNbboTickerDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.ticks.stocks.nbbo>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.ticks.stocks.nbbo>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.ticks.stocks.nbbo>[0],
  params2: Parameters<ReturnType<typeof client.v2.ticks.stocks.nbbo>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.ticks.stocks.nbbo>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TicksStocksNbboTickerDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.ticks.stocks.nbbo>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2TicksStocksNbboTickerDateQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2TicksStocksTradesTickerDateQueryKey(
  params: Parameters<typeof client.v2.ticks.stocks.trades>[0],
  params2: Parameters<ReturnType<typeof client.v2.ticks.stocks.trades>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.ticks.stocks.trades>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/ticks/stocks/trades/{ticker}/{date}', params, params2, keyArgs] as const
}

export function getV2TicksStocksTradesTickerDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.ticks.stocks.trades>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.ticks.stocks.trades>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.ticks.stocks.trades>[0],
  params2: Parameters<ReturnType<typeof client.v2.ticks.stocks.trades>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.ticks.stocks.trades>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.ticks.stocks.trades>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2TicksStocksTradesTickerDateQueryKey>
  >({
    queryKey: getV2TicksStocksTradesTickerDateQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.ticks.stocks
        .trades(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2TicksStocksTradesTickerDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.ticks.stocks.trades>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.ticks.stocks.trades>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.ticks.stocks.trades>[0],
  params2: Parameters<ReturnType<typeof client.v2.ticks.stocks.trades>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.ticks.stocks.trades>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TicksStocksTradesTickerDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.ticks.stocks.trades>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2TicksStocksTradesTickerDateQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2TicksStocksTradesTickerDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.ticks.stocks.trades>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.ticks.stocks.trades>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.ticks.stocks.trades>[0],
  params2: Parameters<ReturnType<typeof client.v2.ticks.stocks.trades>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.ticks.stocks.trades>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TicksStocksTradesTickerDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.ticks.stocks.trades>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2TicksStocksTradesTickerDateQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3QuotesFxTickerQueryKey(
  params: Parameters<typeof client.v3.quotes>[0],
  options?: Parameters<ReturnType<typeof client.v3.quotes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/quotes/{fxTicker}', params, keyArgs] as const
}

export function getV3QuotesFxTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.quotes>[0],
  options?: Parameters<ReturnType<typeof client.v3.quotes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3QuotesFxTickerQueryKey>
  >({
    queryKey: getV3QuotesFxTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .quotes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3QuotesFxTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.quotes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3QuotesFxTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.quotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3QuotesFxTickerQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3QuotesFxTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.quotes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3QuotesFxTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.quotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3QuotesFxTickerQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3QuotesOptionsTickerQueryKey(
  params: Parameters<typeof client.v3.quotes>[0],
  options?: Parameters<ReturnType<typeof client.v3.quotes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/quotes/{optionsTicker}', params, keyArgs] as const
}

export function getV3QuotesOptionsTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.quotes>[0],
  options?: Parameters<ReturnType<typeof client.v3.quotes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3QuotesOptionsTickerQueryKey>
  >({
    queryKey: getV3QuotesOptionsTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .quotes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3QuotesOptionsTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.quotes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3QuotesOptionsTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.quotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3QuotesOptionsTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3QuotesOptionsTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.quotes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3QuotesOptionsTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.quotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3QuotesOptionsTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3QuotesStockTickerQueryKey(
  params: Parameters<typeof client.v3.quotes>[0],
  options?: Parameters<ReturnType<typeof client.v3.quotes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/quotes/{stockTicker}', params, keyArgs] as const
}

export function getV3QuotesStockTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.quotes>[0],
  options?: Parameters<ReturnType<typeof client.v3.quotes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3QuotesStockTickerQueryKey>
  >({
    queryKey: getV3QuotesStockTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .quotes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3QuotesStockTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.quotes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3QuotesStockTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.quotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3QuotesStockTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3QuotesStockTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.quotes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3QuotesStockTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.quotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3QuotesStockTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3ReferenceConditionsQueryKey(
  options?: Parameters<typeof client.v3.reference.conditions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/reference/conditions', keyArgs] as const
}

export function getV3ReferenceConditionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.reference.conditions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.reference.conditions.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.reference.conditions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v3.reference.conditions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3ReferenceConditionsQueryKey>
  >({
    queryKey: getV3ReferenceConditionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.reference.conditions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3ReferenceConditions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.reference.conditions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.reference.conditions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.reference.conditions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ReferenceConditionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.reference.conditions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3ReferenceConditionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3ReferenceConditions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.reference.conditions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.reference.conditions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.reference.conditions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ReferenceConditionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.reference.conditions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3ReferenceConditionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3ReferenceDividendsQueryKey(
  options?: Parameters<typeof client.v3.reference.dividends.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/reference/dividends', keyArgs] as const
}

export function getV3ReferenceDividendsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.reference.dividends.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.reference.dividends.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.reference.dividends.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.reference.dividends.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3ReferenceDividendsQueryKey>
  >({
    queryKey: getV3ReferenceDividendsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.reference.dividends.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3ReferenceDividends<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.reference.dividends.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.reference.dividends.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.reference.dividends.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ReferenceDividendsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.reference.dividends.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3ReferenceDividendsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3ReferenceDividends<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.reference.dividends.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.reference.dividends.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.reference.dividends.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ReferenceDividendsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.reference.dividends.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3ReferenceDividendsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3ReferenceExchangesQueryKey(
  options?: Parameters<typeof client.v3.reference.exchanges.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/reference/exchanges', keyArgs] as const
}

export function getV3ReferenceExchangesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.reference.exchanges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.reference.exchanges.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.reference.exchanges.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.reference.exchanges.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3ReferenceExchangesQueryKey>
  >({
    queryKey: getV3ReferenceExchangesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.reference.exchanges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3ReferenceExchanges<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.reference.exchanges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.reference.exchanges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.reference.exchanges.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ReferenceExchangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.reference.exchanges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3ReferenceExchangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3ReferenceExchanges<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.reference.exchanges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.reference.exchanges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.reference.exchanges.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ReferenceExchangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.reference.exchanges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3ReferenceExchangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3ReferenceOptionsContractsQueryKey(
  options?: Parameters<typeof client.v3.reference.options.contracts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/reference/options/contracts', keyArgs] as const
}

export function getV3ReferenceOptionsContractsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.reference.options.contracts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v3.reference.options.contracts.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v3.reference.options.contracts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v3.reference.options.contracts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3ReferenceOptionsContractsQueryKey>
  >({
    queryKey: getV3ReferenceOptionsContractsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.reference.options.contracts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3ReferenceOptionsContracts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.reference.options.contracts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v3.reference.options.contracts.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.reference.options.contracts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ReferenceOptionsContractsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.reference.options.contracts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3ReferenceOptionsContractsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3ReferenceOptionsContracts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.reference.options.contracts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v3.reference.options.contracts.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.reference.options.contracts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ReferenceOptionsContractsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.reference.options.contracts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3ReferenceOptionsContractsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3ReferenceOptionsContractsOptionsTickerQueryKey(
  params: Parameters<typeof client.v3.reference.options.contracts>[0],
  options?: Parameters<ReturnType<typeof client.v3.reference.options.contracts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/reference/options/contracts/{options_ticker}', params, keyArgs] as const
}

export function getV3ReferenceOptionsContractsOptionsTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.reference.options.contracts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.reference.options.contracts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.reference.options.contracts>[0],
  options?: Parameters<ReturnType<typeof client.v3.reference.options.contracts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.reference.options.contracts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3ReferenceOptionsContractsOptionsTickerQueryKey>
  >({
    queryKey: getV3ReferenceOptionsContractsOptionsTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.reference.options
        .contracts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3ReferenceOptionsContractsOptionsTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.reference.options.contracts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.reference.options.contracts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.reference.options.contracts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.reference.options.contracts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ReferenceOptionsContractsOptionsTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.reference.options.contracts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3ReferenceOptionsContractsOptionsTickerQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3ReferenceOptionsContractsOptionsTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.reference.options.contracts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.reference.options.contracts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.reference.options.contracts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.reference.options.contracts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ReferenceOptionsContractsOptionsTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.reference.options.contracts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3ReferenceOptionsContractsOptionsTickerQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3ReferenceSplitsQueryKey(
  options?: Parameters<typeof client.v3.reference.splits.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/reference/splits', keyArgs] as const
}

export function getV3ReferenceSplitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.reference.splits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.reference.splits.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.reference.splits.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.reference.splits.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3ReferenceSplitsQueryKey>
  >({
    queryKey: getV3ReferenceSplitsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.reference.splits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3ReferenceSplits<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.reference.splits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.reference.splits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.reference.splits.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ReferenceSplitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.reference.splits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3ReferenceSplitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3ReferenceSplits<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.reference.splits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.reference.splits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.reference.splits.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ReferenceSplitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.reference.splits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3ReferenceSplitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3ReferenceTickersQueryKey(
  options?: Parameters<typeof client.v3.reference.tickers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/reference/tickers', keyArgs] as const
}

export function getV3ReferenceTickersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.reference.tickers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.reference.tickers.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.reference.tickers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.reference.tickers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3ReferenceTickersQueryKey>
  >({
    queryKey: getV3ReferenceTickersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.reference.tickers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3ReferenceTickers<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.reference.tickers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.reference.tickers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.reference.tickers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ReferenceTickersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.reference.tickers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3ReferenceTickersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3ReferenceTickers<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.reference.tickers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.reference.tickers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.reference.tickers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ReferenceTickersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.reference.tickers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3ReferenceTickersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3ReferenceTickersTypesQueryKey(
  options?: Parameters<typeof client.v3.reference.tickers.types.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/reference/tickers/types', keyArgs] as const
}

export function getV3ReferenceTickersTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.reference.tickers.types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v3.reference.tickers.types.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v3.reference.tickers.types.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v3.reference.tickers.types.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3ReferenceTickersTypesQueryKey>
  >({
    queryKey: getV3ReferenceTickersTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.reference.tickers.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3ReferenceTickersTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.reference.tickers.types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v3.reference.tickers.types.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.reference.tickers.types.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ReferenceTickersTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.reference.tickers.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3ReferenceTickersTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3ReferenceTickersTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.reference.tickers.types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v3.reference.tickers.types.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.reference.tickers.types.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ReferenceTickersTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.reference.tickers.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3ReferenceTickersTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3ReferenceTickersTickerQueryKey(
  params: Parameters<typeof client.v3.reference.tickers>[0],
  options?: Parameters<ReturnType<typeof client.v3.reference.tickers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/reference/tickers/{ticker}', params, keyArgs] as const
}

export function getV3ReferenceTickersTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.reference.tickers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.reference.tickers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.reference.tickers>[0],
  options?: Parameters<ReturnType<typeof client.v3.reference.tickers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.reference.tickers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3ReferenceTickersTickerQueryKey>
  >({
    queryKey: getV3ReferenceTickersTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.reference
        .tickers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3ReferenceTickersTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.reference.tickers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.reference.tickers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.reference.tickers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.reference.tickers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ReferenceTickersTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.reference.tickers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3ReferenceTickersTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3ReferenceTickersTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.reference.tickers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.reference.tickers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.reference.tickers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.reference.tickers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ReferenceTickersTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.reference.tickers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3ReferenceTickersTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3SnapshotQueryKey(options?: Parameters<typeof client.v3.snapshot.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/snapshot', keyArgs] as const
}

export function getV3SnapshotQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.snapshot.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.snapshot.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.snapshot.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.snapshot.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3SnapshotQueryKey>
  >({
    queryKey: getV3SnapshotQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.snapshot.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3Snapshot<
  TData = Extract<Awaited<ReturnType<typeof client.v3.snapshot.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.snapshot.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.snapshot.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3SnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.snapshot.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3SnapshotQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3Snapshot<
  TData = Extract<Awaited<ReturnType<typeof client.v3.snapshot.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.snapshot.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.snapshot.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3SnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.snapshot.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3SnapshotQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3SnapshotIndicesQueryKey(
  options?: Parameters<typeof client.v3.snapshot.indices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/snapshot/indices', keyArgs] as const
}

export function getV3SnapshotIndicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.snapshot.indices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.snapshot.indices.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.snapshot.indices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.snapshot.indices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3SnapshotIndicesQueryKey>
  >({
    queryKey: getV3SnapshotIndicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.snapshot.indices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3SnapshotIndices<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.snapshot.indices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.snapshot.indices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.snapshot.indices.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3SnapshotIndicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.snapshot.indices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3SnapshotIndicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3SnapshotIndices<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.snapshot.indices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.snapshot.indices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.snapshot.indices.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3SnapshotIndicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.snapshot.indices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3SnapshotIndicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3SnapshotOptionsUnderlyingAssetQueryKey(
  params: Parameters<typeof client.v3.snapshot.options>[0],
  options?: Parameters<ReturnType<typeof client.v3.snapshot.options>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/snapshot/options/{underlyingAsset}', params, keyArgs] as const
}

export function getV3SnapshotOptionsUnderlyingAssetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.snapshot.options>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.snapshot.options>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.snapshot.options>[0],
  options?: Parameters<ReturnType<typeof client.v3.snapshot.options>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.snapshot.options>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3SnapshotOptionsUnderlyingAssetQueryKey>
  >({
    queryKey: getV3SnapshotOptionsUnderlyingAssetQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.snapshot
        .options(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3SnapshotOptionsUnderlyingAsset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.snapshot.options>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.snapshot.options>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.snapshot.options>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.snapshot.options>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3SnapshotOptionsUnderlyingAssetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.snapshot.options>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3SnapshotOptionsUnderlyingAssetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3SnapshotOptionsUnderlyingAsset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.snapshot.options>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.snapshot.options>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.snapshot.options>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.snapshot.options>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3SnapshotOptionsUnderlyingAssetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.snapshot.options>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3SnapshotOptionsUnderlyingAssetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3SnapshotOptionsUnderlyingAssetOptionContractQueryKey(
  params: Parameters<typeof client.v3.snapshot.options>[0],
  params2: Parameters<ReturnType<typeof client.v3.snapshot.options>>[0],
) {
  return ['v3', '/v3/snapshot/options/{underlyingAsset}/{optionContract}', params, params2] as const
}

export function getV3SnapshotOptionsUnderlyingAssetOptionContractQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.snapshot.options>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.snapshot.options>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.snapshot.options>[0],
  params2: Parameters<ReturnType<typeof client.v3.snapshot.options>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.snapshot.options>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.snapshot.options>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3SnapshotOptionsUnderlyingAssetOptionContractQueryKey>
  >({
    queryKey: getV3SnapshotOptionsUnderlyingAssetOptionContractQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.snapshot
        .options(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3SnapshotOptionsUnderlyingAssetOptionContract<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.snapshot.options>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.snapshot.options>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.snapshot.options>[0],
  params2: Parameters<ReturnType<typeof client.v3.snapshot.options>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.snapshot.options>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3SnapshotOptionsUnderlyingAssetOptionContractQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.snapshot.options>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3SnapshotOptionsUnderlyingAssetOptionContractQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3SnapshotOptionsUnderlyingAssetOptionContract<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.snapshot.options>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.snapshot.options>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.snapshot.options>[0],
  params2: Parameters<ReturnType<typeof client.v3.snapshot.options>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.snapshot.options>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3SnapshotOptionsUnderlyingAssetOptionContractQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.snapshot.options>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3SnapshotOptionsUnderlyingAssetOptionContractQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3TradesCryptoTickerQueryKey(
  params: Parameters<typeof client.v3.trades>[0],
  options?: Parameters<ReturnType<typeof client.v3.trades>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/trades/{cryptoTicker}', params, keyArgs] as const
}

export function getV3TradesCryptoTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.trades>[0],
  options?: Parameters<ReturnType<typeof client.v3.trades>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3TradesCryptoTickerQueryKey>
  >({
    queryKey: getV3TradesCryptoTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .trades(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3TradesCryptoTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.trades>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3TradesCryptoTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.trades>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3TradesCryptoTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3TradesCryptoTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.trades>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3TradesCryptoTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.trades>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3TradesCryptoTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3TradesOptionsTickerQueryKey(
  params: Parameters<typeof client.v3.trades>[0],
  options?: Parameters<ReturnType<typeof client.v3.trades>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/trades/{optionsTicker}', params, keyArgs] as const
}

export function getV3TradesOptionsTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.trades>[0],
  options?: Parameters<ReturnType<typeof client.v3.trades>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3TradesOptionsTickerQueryKey>
  >({
    queryKey: getV3TradesOptionsTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .trades(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3TradesOptionsTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.trades>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3TradesOptionsTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.trades>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3TradesOptionsTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3TradesOptionsTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.trades>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3TradesOptionsTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.trades>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3TradesOptionsTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3TradesStockTickerQueryKey(
  params: Parameters<typeof client.v3.trades>[0],
  options?: Parameters<ReturnType<typeof client.v3.trades>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/trades/{stockTicker}', params, keyArgs] as const
}

export function getV3TradesStockTickerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.trades>[0],
  options?: Parameters<ReturnType<typeof client.v3.trades>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3TradesStockTickerQueryKey>
  >({
    queryKey: getV3TradesStockTickerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .trades(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3TradesStockTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.trades>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3TradesStockTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.trades>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3TradesStockTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3TradesStockTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.trades>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3TradesStockTickerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.trades>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3TradesStockTickerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getVXReferenceIposQueryKey(
  options?: Parameters<typeof client.vX.reference.ipos.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vX', '/vX/reference/ipos', keyArgs] as const
}

export function getVXReferenceIposQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.vX.reference.ipos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vX.reference.ipos.get>>['error'], null>,
>(options?: Parameters<typeof client.vX.reference.ipos.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.vX.reference.ipos.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVXReferenceIposQueryKey>
  >({
    queryKey: getVXReferenceIposQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vX.reference.ipos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVXReferenceIpos<
  TData = Extract<
    Awaited<ReturnType<typeof client.vX.reference.ipos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vX.reference.ipos.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.vX.reference.ipos.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVXReferenceIposQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.vX.reference.ipos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVXReferenceIposQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVXReferenceIpos<
  TData = Extract<
    Awaited<ReturnType<typeof client.vX.reference.ipos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vX.reference.ipos.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.vX.reference.ipos.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVXReferenceIposQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.vX.reference.ipos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVXReferenceIposQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVXReferenceTickersIdEventsQueryKey(
  params: Parameters<typeof client.vX.reference.tickers>[0],
  options?: Parameters<ReturnType<typeof client.vX.reference.tickers>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vX', '/vX/reference/tickers/{id}/events', params, keyArgs] as const
}

export function getVXReferenceTickersIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vX.reference.tickers>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vX.reference.tickers>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vX.reference.tickers>[0],
  options?: Parameters<ReturnType<typeof client.vX.reference.tickers>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vX.reference.tickers>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVXReferenceTickersIdEventsQueryKey>
  >({
    queryKey: getVXReferenceTickersIdEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vX.reference
        .tickers(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVXReferenceTickersIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vX.reference.tickers>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vX.reference.tickers>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vX.reference.tickers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vX.reference.tickers>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVXReferenceTickersIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vX.reference.tickers>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVXReferenceTickersIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVXReferenceTickersIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vX.reference.tickers>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vX.reference.tickers>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vX.reference.tickers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vX.reference.tickers>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVXReferenceTickersIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vX.reference.tickers>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVXReferenceTickersIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
