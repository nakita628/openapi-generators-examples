import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getBenzingaV1AnalystInsightsQueryOptions(
  options?: Parameters<(typeof client.benzinga.v1)['analyst-insights']['get']>[0],
) {
  return {
    queryKey: getBenzingaV1AnalystInsightsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.benzinga.v1['analyst-insights'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.benzinga.v1)['analyst-insights']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.benzinga.v1)['analyst-insights']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBenzingaV1AnalystInsightsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.benzinga.v1)['analyst-insights']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBenzingaV1AnalystInsightsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.benzinga.v1['analyst-insights'].get({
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

export function getBenzingaV1AnalystsQueryKey(
  options?: Parameters<typeof client.benzinga.v1.analysts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['benzinga', '/benzinga/v1/analysts', keyArgs] as const
}

export function getBenzingaV1AnalystsQueryOptions(
  options?: Parameters<typeof client.benzinga.v1.analysts.get>[0],
) {
  return {
    queryKey: getBenzingaV1AnalystsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.benzinga.v1.analysts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.benzinga.v1.analysts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.benzinga.v1.analysts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBenzingaV1AnalystsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.benzinga.v1.analysts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBenzingaV1AnalystsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.benzinga.v1.analysts.get({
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

export function getBenzingaV1BullsBearsSayQueryKey(
  options?: Parameters<(typeof client.benzinga.v1)['bulls-bears-say']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['benzinga', '/benzinga/v1/bulls-bears-say', keyArgs] as const
}

export function getBenzingaV1BullsBearsSayQueryOptions(
  options?: Parameters<(typeof client.benzinga.v1)['bulls-bears-say']['get']>[0],
) {
  return {
    queryKey: getBenzingaV1BullsBearsSayQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.benzinga.v1['bulls-bears-say'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.benzinga.v1)['bulls-bears-say']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.benzinga.v1)['bulls-bears-say']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBenzingaV1BullsBearsSayQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.benzinga.v1)['bulls-bears-say']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBenzingaV1BullsBearsSayQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.benzinga.v1['bulls-bears-say'].get({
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

export function getBenzingaV1ConsensusRatingsTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.benzinga.v1)['consensus-ratings']>[0]>,
  options?: Parameters<ReturnType<(typeof client.benzinga.v1)['consensus-ratings']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['benzinga', '/benzinga/v1/consensus-ratings/{ticker}', toValue(params), keyArgs] as const
}

export function getBenzingaV1ConsensusRatingsTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.benzinga.v1)['consensus-ratings']>[0]>,
  options?: Parameters<ReturnType<(typeof client.benzinga.v1)['consensus-ratings']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBenzingaV1ConsensusRatingsTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.benzinga.v1['consensus-ratings'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.benzinga.v1)['consensus-ratings']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.benzinga.v1)['consensus-ratings']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.benzinga.v1)['consensus-ratings']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBenzingaV1ConsensusRatingsTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBenzingaV1ConsensusRatingsTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.benzinga.v1['consensus-ratings'](toValue(params)).get({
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

export function getBenzingaV1EarningsQueryKey(
  options?: Parameters<typeof client.benzinga.v1.earnings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['benzinga', '/benzinga/v1/earnings', keyArgs] as const
}

export function getBenzingaV1EarningsQueryOptions(
  options?: Parameters<typeof client.benzinga.v1.earnings.get>[0],
) {
  return {
    queryKey: getBenzingaV1EarningsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.benzinga.v1.earnings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.benzinga.v1.earnings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.benzinga.v1.earnings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBenzingaV1EarningsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.benzinga.v1.earnings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBenzingaV1EarningsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.benzinga.v1.earnings.get({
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

export function getBenzingaV1FirmsQueryKey(
  options?: Parameters<typeof client.benzinga.v1.firms.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['benzinga', '/benzinga/v1/firms', keyArgs] as const
}

export function getBenzingaV1FirmsQueryOptions(
  options?: Parameters<typeof client.benzinga.v1.firms.get>[0],
) {
  return {
    queryKey: getBenzingaV1FirmsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.benzinga.v1.firms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.benzinga.v1.firms.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.benzinga.v1.firms.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBenzingaV1FirmsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.benzinga.v1.firms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBenzingaV1FirmsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.benzinga.v1.firms.get({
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

export function getBenzingaV1GuidanceQueryKey(
  options?: Parameters<typeof client.benzinga.v1.guidance.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['benzinga', '/benzinga/v1/guidance', keyArgs] as const
}

export function getBenzingaV1GuidanceQueryOptions(
  options?: Parameters<typeof client.benzinga.v1.guidance.get>[0],
) {
  return {
    queryKey: getBenzingaV1GuidanceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.benzinga.v1.guidance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.benzinga.v1.guidance.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.benzinga.v1.guidance.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBenzingaV1GuidanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.benzinga.v1.guidance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBenzingaV1GuidanceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.benzinga.v1.guidance.get({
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

export function getBenzingaV1RatingsQueryKey(
  options?: Parameters<typeof client.benzinga.v1.ratings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['benzinga', '/benzinga/v1/ratings', keyArgs] as const
}

export function getBenzingaV1RatingsQueryOptions(
  options?: Parameters<typeof client.benzinga.v1.ratings.get>[0],
) {
  return {
    queryKey: getBenzingaV1RatingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.benzinga.v1.ratings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.benzinga.v1.ratings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.benzinga.v1.ratings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBenzingaV1RatingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.benzinga.v1.ratings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBenzingaV1RatingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.benzinga.v1.ratings.get({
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

export function getBenzingaV2NewsQueryKey(
  options?: Parameters<typeof client.benzinga.v2.news.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['benzinga', '/benzinga/v2/news', keyArgs] as const
}

export function getBenzingaV2NewsQueryOptions(
  options?: Parameters<typeof client.benzinga.v2.news.get>[0],
) {
  return {
    queryKey: getBenzingaV2NewsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.benzinga.v2.news.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBenzingaV2News<
  TData = Extract<Awaited<ReturnType<typeof client.benzinga.v2.news.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.benzinga.v2.news.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.benzinga.v2.news.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.benzinga.v2.news.get>>, { error: null }>['data'],
          ReturnType<typeof getBenzingaV2NewsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.benzinga.v2.news.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBenzingaV2NewsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.benzinga.v2.news.get({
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

export function getConsumerSpendingEuV1MerchantAggregatesQueryKey(
  options?: Parameters<
    (typeof client)['consumer-spending']['eu']['v1']['merchant-aggregates']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer-spending', '/consumer-spending/eu/v1/merchant-aggregates', keyArgs] as const
}

export function getConsumerSpendingEuV1MerchantAggregatesQueryOptions(
  options?: Parameters<
    (typeof client)['consumer-spending']['eu']['v1']['merchant-aggregates']['get']
  >[0],
) {
  return {
    queryKey: getConsumerSpendingEuV1MerchantAggregatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['consumer-spending'].eu.v1['merchant-aggregates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['consumer-spending']['eu']['v1']['merchant-aggregates']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumerSpendingEuV1MerchantAggregatesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getConsumerSpendingEuV1MerchantAggregatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['consumer-spending'].eu.v1['merchant-aggregates'].get({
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

export function getConsumerSpendingEuV1MerchantHierarchyQueryKey(
  options?: Parameters<
    (typeof client)['consumer-spending']['eu']['v1']['merchant-hierarchy']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['consumer-spending', '/consumer-spending/eu/v1/merchant-hierarchy', keyArgs] as const
}

export function getConsumerSpendingEuV1MerchantHierarchyQueryOptions(
  options?: Parameters<
    (typeof client)['consumer-spending']['eu']['v1']['merchant-hierarchy']['get']
  >[0],
) {
  return {
    queryKey: getConsumerSpendingEuV1MerchantHierarchyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['consumer-spending'].eu.v1['merchant-hierarchy'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['consumer-spending']['eu']['v1']['merchant-hierarchy']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getConsumerSpendingEuV1MerchantHierarchyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getConsumerSpendingEuV1MerchantHierarchyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['consumer-spending'].eu.v1['merchant-hierarchy'].get({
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

export function getCryptoV1ExchangesQueryKey(
  options?: Parameters<typeof client.crypto.v1.exchanges.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crypto', '/crypto/v1/exchanges', keyArgs] as const
}

export function getCryptoV1ExchangesQueryOptions(
  options?: Parameters<typeof client.crypto.v1.exchanges.get>[0],
) {
  return {
    queryKey: getCryptoV1ExchangesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crypto.v1.exchanges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.crypto.v1.exchanges.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.crypto.v1.exchanges.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCryptoV1ExchangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crypto.v1.exchanges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCryptoV1ExchangesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crypto.v1.exchanges.get({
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

export function getEtfGlobalV1AnalyticsQueryKey(
  options?: Parameters<(typeof client)['etf-global']['v1']['analytics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['etf-global', '/etf-global/v1/analytics', keyArgs] as const
}

export function getEtfGlobalV1AnalyticsQueryOptions(
  options?: Parameters<(typeof client)['etf-global']['v1']['analytics']['get']>[0],
) {
  return {
    queryKey: getEtfGlobalV1AnalyticsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['etf-global'].v1.analytics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['etf-global']['v1']['analytics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['etf-global']['v1']['analytics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEtfGlobalV1AnalyticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['etf-global']['v1']['analytics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEtfGlobalV1AnalyticsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['etf-global'].v1.analytics.get({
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

export function getEtfGlobalV1ConstituentsQueryKey(
  options?: Parameters<(typeof client)['etf-global']['v1']['constituents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['etf-global', '/etf-global/v1/constituents', keyArgs] as const
}

export function getEtfGlobalV1ConstituentsQueryOptions(
  options?: Parameters<(typeof client)['etf-global']['v1']['constituents']['get']>[0],
) {
  return {
    queryKey: getEtfGlobalV1ConstituentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['etf-global'].v1.constituents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['etf-global']['v1']['constituents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['etf-global']['v1']['constituents']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEtfGlobalV1ConstituentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['etf-global']['v1']['constituents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEtfGlobalV1ConstituentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['etf-global'].v1.constituents.get({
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

export function getEtfGlobalV1FundFlowsQueryKey(
  options?: Parameters<(typeof client)['etf-global']['v1']['fund-flows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['etf-global', '/etf-global/v1/fund-flows', keyArgs] as const
}

export function getEtfGlobalV1FundFlowsQueryOptions(
  options?: Parameters<(typeof client)['etf-global']['v1']['fund-flows']['get']>[0],
) {
  return {
    queryKey: getEtfGlobalV1FundFlowsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['etf-global'].v1['fund-flows'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['etf-global']['v1']['fund-flows']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['etf-global']['v1']['fund-flows']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEtfGlobalV1FundFlowsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['etf-global']['v1']['fund-flows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEtfGlobalV1FundFlowsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['etf-global'].v1['fund-flows'].get({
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

export function getEtfGlobalV1ProfilesQueryKey(
  options?: Parameters<(typeof client)['etf-global']['v1']['profiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['etf-global', '/etf-global/v1/profiles', keyArgs] as const
}

export function getEtfGlobalV1ProfilesQueryOptions(
  options?: Parameters<(typeof client)['etf-global']['v1']['profiles']['get']>[0],
) {
  return {
    queryKey: getEtfGlobalV1ProfilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['etf-global'].v1.profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['etf-global']['v1']['profiles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['etf-global']['v1']['profiles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEtfGlobalV1ProfilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['etf-global']['v1']['profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEtfGlobalV1ProfilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['etf-global'].v1.profiles.get({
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

export function getEtfGlobalV1TaxonomiesQueryKey(
  options?: Parameters<(typeof client)['etf-global']['v1']['taxonomies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['etf-global', '/etf-global/v1/taxonomies', keyArgs] as const
}

export function getEtfGlobalV1TaxonomiesQueryOptions(
  options?: Parameters<(typeof client)['etf-global']['v1']['taxonomies']['get']>[0],
) {
  return {
    queryKey: getEtfGlobalV1TaxonomiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['etf-global'].v1.taxonomies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['etf-global']['v1']['taxonomies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['etf-global']['v1']['taxonomies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEtfGlobalV1TaxonomiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['etf-global']['v1']['taxonomies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEtfGlobalV1TaxonomiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['etf-global'].v1.taxonomies.get({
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

export function getFedV1FundingConditionsQueryKey(
  options?: Parameters<(typeof client.fed.v1)['funding-conditions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fed', '/fed/v1/funding-conditions', keyArgs] as const
}

export function getFedV1FundingConditionsQueryOptions(
  options?: Parameters<(typeof client.fed.v1)['funding-conditions']['get']>[0],
) {
  return {
    queryKey: getFedV1FundingConditionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.fed.v1['funding-conditions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.fed.v1)['funding-conditions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.fed.v1)['funding-conditions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFedV1FundingConditionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.fed.v1)['funding-conditions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFedV1FundingConditionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.fed.v1['funding-conditions'].get({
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

export function getFedV1InflationQueryKey(
  options?: Parameters<typeof client.fed.v1.inflation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fed', '/fed/v1/inflation', keyArgs] as const
}

export function getFedV1InflationQueryOptions(
  options?: Parameters<typeof client.fed.v1.inflation.get>[0],
) {
  return {
    queryKey: getFedV1InflationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.fed.v1.inflation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFedV1Inflation<
  TData = Extract<Awaited<ReturnType<typeof client.fed.v1.inflation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fed.v1.inflation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.fed.v1.inflation.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.fed.v1.inflation.get>>, { error: null }>['data'],
          ReturnType<typeof getFedV1InflationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fed.v1.inflation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFedV1InflationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.fed.v1.inflation.get({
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

export function getFedV1InflationExpectationsQueryKey(
  options?: Parameters<(typeof client.fed.v1)['inflation-expectations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fed', '/fed/v1/inflation-expectations', keyArgs] as const
}

export function getFedV1InflationExpectationsQueryOptions(
  options?: Parameters<(typeof client.fed.v1)['inflation-expectations']['get']>[0],
) {
  return {
    queryKey: getFedV1InflationExpectationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.fed.v1['inflation-expectations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.fed.v1)['inflation-expectations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.fed.v1)['inflation-expectations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFedV1InflationExpectationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.fed.v1)['inflation-expectations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFedV1InflationExpectationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.fed.v1['inflation-expectations'].get({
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

export function getFedV1LaborMarketQueryKey(
  options?: Parameters<(typeof client.fed.v1)['labor-market']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fed', '/fed/v1/labor-market', keyArgs] as const
}

export function getFedV1LaborMarketQueryOptions(
  options?: Parameters<(typeof client.fed.v1)['labor-market']['get']>[0],
) {
  return {
    queryKey: getFedV1LaborMarketQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.fed.v1['labor-market'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.fed.v1)['labor-market']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.fed.v1)['labor-market']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFedV1LaborMarketQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.fed.v1)['labor-market']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFedV1LaborMarketQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.fed.v1['labor-market'].get({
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

export function getFedV1TreasuryYieldsQueryKey(
  options?: Parameters<(typeof client.fed.v1)['treasury-yields']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fed', '/fed/v1/treasury-yields', keyArgs] as const
}

export function getFedV1TreasuryYieldsQueryOptions(
  options?: Parameters<(typeof client.fed.v1)['treasury-yields']['get']>[0],
) {
  return {
    queryKey: getFedV1TreasuryYieldsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.fed.v1['treasury-yields'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.fed.v1)['treasury-yields']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.fed.v1)['treasury-yields']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFedV1TreasuryYieldsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.fed.v1)['treasury-yields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFedV1TreasuryYieldsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.fed.v1['treasury-yields'].get({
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

export function getForexV1ExchangesQueryKey(
  options?: Parameters<typeof client.forex.v1.exchanges.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['forex', '/forex/v1/exchanges', keyArgs] as const
}

export function getForexV1ExchangesQueryOptions(
  options?: Parameters<typeof client.forex.v1.exchanges.get>[0],
) {
  return {
    queryKey: getForexV1ExchangesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.forex.v1.exchanges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.forex.v1.exchanges.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.forex.v1.exchanges.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getForexV1ExchangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.forex.v1.exchanges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getForexV1ExchangesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.forex.v1.exchanges.get({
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

export function getFuturesV1AggsTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.futures.v1.aggs>[0]>,
  options?: Parameters<ReturnType<typeof client.futures.v1.aggs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['futures', '/futures/v1/aggs/{ticker}', toValue(params), keyArgs] as const
}

export function getFuturesV1AggsTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.futures.v1.aggs>[0]>,
  options?: Parameters<ReturnType<typeof client.futures.v1.aggs>['get']>[0],
) {
  return {
    queryKey: computed(() => getFuturesV1AggsTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.futures.v1
        .aggs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.futures.v1.aggs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.futures.v1.aggs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.futures.v1.aggs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFuturesV1AggsTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFuturesV1AggsTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.futures.v1
          .aggs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getFuturesV1ContractsQueryOptions(
  options?: Parameters<typeof client.futures.v1.contracts.get>[0],
) {
  return {
    queryKey: getFuturesV1ContractsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.futures.v1.contracts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.futures.v1.contracts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.futures.v1.contracts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFuturesV1ContractsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.futures.v1.contracts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFuturesV1ContractsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.futures.v1.contracts.get({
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

export function getFuturesV1ExchangesQueryKey(
  options?: Parameters<typeof client.futures.v1.exchanges.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['futures', '/futures/v1/exchanges', keyArgs] as const
}

export function getFuturesV1ExchangesQueryOptions(
  options?: Parameters<typeof client.futures.v1.exchanges.get>[0],
) {
  return {
    queryKey: getFuturesV1ExchangesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.futures.v1.exchanges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.futures.v1.exchanges.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.futures.v1.exchanges.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFuturesV1ExchangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.futures.v1.exchanges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFuturesV1ExchangesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.futures.v1.exchanges.get({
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

export function getFuturesV1MarketStatusQueryKey(
  options?: Parameters<(typeof client.futures.v1)['market-status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['futures', '/futures/v1/market-status', keyArgs] as const
}

export function getFuturesV1MarketStatusQueryOptions(
  options?: Parameters<(typeof client.futures.v1)['market-status']['get']>[0],
) {
  return {
    queryKey: getFuturesV1MarketStatusQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.futures.v1['market-status'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.futures.v1)['market-status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.futures.v1)['market-status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFuturesV1MarketStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.futures.v1)['market-status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFuturesV1MarketStatusQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.futures.v1['market-status'].get({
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

export function getFuturesV1ProductsQueryKey(
  options?: Parameters<typeof client.futures.v1.products.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['futures', '/futures/v1/products', keyArgs] as const
}

export function getFuturesV1ProductsQueryOptions(
  options?: Parameters<typeof client.futures.v1.products.get>[0],
) {
  return {
    queryKey: getFuturesV1ProductsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.futures.v1.products.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.futures.v1.products.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.futures.v1.products.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFuturesV1ProductsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.futures.v1.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFuturesV1ProductsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.futures.v1.products.get({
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

export function getFuturesV1QuotesTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.futures.v1.quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.futures.v1.quotes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['futures', '/futures/v1/quotes/{ticker}', toValue(params), keyArgs] as const
}

export function getFuturesV1QuotesTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.futures.v1.quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.futures.v1.quotes>['get']>[0],
) {
  return {
    queryKey: computed(() => getFuturesV1QuotesTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.futures.v1
        .quotes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.futures.v1.quotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.futures.v1.quotes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.futures.v1.quotes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFuturesV1QuotesTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFuturesV1QuotesTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.futures.v1
          .quotes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getFuturesV1SchedulesQueryOptions(
  options?: Parameters<typeof client.futures.v1.schedules.get>[0],
) {
  return {
    queryKey: getFuturesV1SchedulesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.futures.v1.schedules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.futures.v1.schedules.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.futures.v1.schedules.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFuturesV1SchedulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.futures.v1.schedules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFuturesV1SchedulesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.futures.v1.schedules.get({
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

export function getFuturesV1SnapshotQueryKey(
  options?: Parameters<typeof client.futures.v1.snapshot.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['futures', '/futures/v1/snapshot', keyArgs] as const
}

export function getFuturesV1SnapshotQueryOptions(
  options?: Parameters<typeof client.futures.v1.snapshot.get>[0],
) {
  return {
    queryKey: getFuturesV1SnapshotQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.futures.v1.snapshot.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.futures.v1.snapshot.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.futures.v1.snapshot.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFuturesV1SnapshotQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.futures.v1.snapshot.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFuturesV1SnapshotQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.futures.v1.snapshot.get({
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

export function getFuturesV1TradesTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.futures.v1.trades>[0]>,
  options?: Parameters<ReturnType<typeof client.futures.v1.trades>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['futures', '/futures/v1/trades/{ticker}', toValue(params), keyArgs] as const
}

export function getFuturesV1TradesTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.futures.v1.trades>[0]>,
  options?: Parameters<ReturnType<typeof client.futures.v1.trades>['get']>[0],
) {
  return {
    queryKey: computed(() => getFuturesV1TradesTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.futures.v1
        .trades(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.futures.v1.trades>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.futures.v1.trades>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.futures.v1.trades>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFuturesV1TradesTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFuturesV1TradesTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.futures.v1
          .trades(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getOptionsV1AdminMessagesQueryOptions(
  options?: Parameters<(typeof client.options.v1)['admin-messages']['get']>[0],
) {
  return {
    queryKey: getOptionsV1AdminMessagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.options.v1['admin-messages'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.options.v1)['admin-messages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.options.v1)['admin-messages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOptionsV1AdminMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.options.v1)['admin-messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOptionsV1AdminMessagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.options.v1['admin-messages'].get({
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

export function getOptionsV1AnalyticsQueryKey(
  options?: Parameters<typeof client.options.v1.analytics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['options', '/options/v1/analytics', keyArgs] as const
}

export function getOptionsV1AnalyticsQueryOptions(
  options?: Parameters<typeof client.options.v1.analytics.get>[0],
) {
  return {
    queryKey: getOptionsV1AnalyticsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.options.v1.analytics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.options.v1.analytics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.options.v1.analytics.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOptionsV1AnalyticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.options.v1.analytics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOptionsV1AnalyticsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.options.v1.analytics.get({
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

export function getOptionsV1AnalyticsExpirationQueryKey(
  options?: Parameters<typeof client.options.v1.analytics.expiration.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['options', '/options/v1/analytics/expiration', keyArgs] as const
}

export function getOptionsV1AnalyticsExpirationQueryOptions(
  options?: Parameters<typeof client.options.v1.analytics.expiration.get>[0],
) {
  return {
    queryKey: getOptionsV1AnalyticsExpirationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.options.v1.analytics.expiration.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.options.v1.analytics.expiration.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.options.v1.analytics.expiration.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOptionsV1AnalyticsExpirationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getOptionsV1AnalyticsExpirationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.options.v1.analytics.expiration.get({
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

export function getOptionsV1AnalyticsStrikeQueryKey(
  options?: Parameters<typeof client.options.v1.analytics.strike.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['options', '/options/v1/analytics/strike', keyArgs] as const
}

export function getOptionsV1AnalyticsStrikeQueryOptions(
  options?: Parameters<typeof client.options.v1.analytics.strike.get>[0],
) {
  return {
    queryKey: getOptionsV1AnalyticsStrikeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.options.v1.analytics.strike.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.options.v1.analytics.strike.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.options.v1.analytics.strike.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOptionsV1AnalyticsStrikeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.options.v1.analytics.strike.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOptionsV1AnalyticsStrikeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.options.v1.analytics.strike.get({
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

export function getOptionsV1AnalyticsUnderlyingQueryKey(
  options?: Parameters<typeof client.options.v1.analytics.underlying.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['options', '/options/v1/analytics/underlying', keyArgs] as const
}

export function getOptionsV1AnalyticsUnderlyingQueryOptions(
  options?: Parameters<typeof client.options.v1.analytics.underlying.get>[0],
) {
  return {
    queryKey: getOptionsV1AnalyticsUnderlyingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.options.v1.analytics.underlying.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.options.v1.analytics.underlying.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.options.v1.analytics.underlying.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOptionsV1AnalyticsUnderlyingQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getOptionsV1AnalyticsUnderlyingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.options.v1.analytics.underlying.get({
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

export function getOptionsV1ExchangesQueryKey(
  options?: Parameters<typeof client.options.v1.exchanges.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['options', '/options/v1/exchanges', keyArgs] as const
}

export function getOptionsV1ExchangesQueryOptions(
  options?: Parameters<typeof client.options.v1.exchanges.get>[0],
) {
  return {
    queryKey: getOptionsV1ExchangesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.options.v1.exchanges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.options.v1.exchanges.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.options.v1.exchanges.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOptionsV1ExchangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.options.v1.exchanges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOptionsV1ExchangesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.options.v1.exchanges.get({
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

export function getOptionsV1OpenInterestQueryKey(
  options?: Parameters<(typeof client.options.v1)['open-interest']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['options', '/options/v1/open-interest', keyArgs] as const
}

export function getOptionsV1OpenInterestQueryOptions(
  options?: Parameters<(typeof client.options.v1)['open-interest']['get']>[0],
) {
  return {
    queryKey: getOptionsV1OpenInterestQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.options.v1['open-interest'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.options.v1)['open-interest']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.options.v1)['open-interest']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOptionsV1OpenInterestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.options.v1)['open-interest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOptionsV1OpenInterestQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.options.v1['open-interest'].get({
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

export function getOptionsV1OpenInterestUnderlyingQueryKey(
  options?: Parameters<(typeof client.options.v1)['open-interest']['underlying']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['options', '/options/v1/open-interest/underlying', keyArgs] as const
}

export function getOptionsV1OpenInterestUnderlyingQueryOptions(
  options?: Parameters<(typeof client.options.v1)['open-interest']['underlying']['get']>[0],
) {
  return {
    queryKey: getOptionsV1OpenInterestUnderlyingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.options.v1['open-interest'].underlying.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.options.v1)['open-interest']['underlying']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.options.v1)['open-interest']['underlying']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOptionsV1OpenInterestUnderlyingQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getOptionsV1OpenInterestUnderlyingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.options.v1['open-interest'].underlying.get({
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

export function getOptionsV1UnusualTradesQueryKey(
  options?: Parameters<(typeof client.options.v1)['unusual-trades']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['options', '/options/v1/unusual-trades', keyArgs] as const
}

export function getOptionsV1UnusualTradesQueryOptions(
  options?: Parameters<(typeof client.options.v1)['unusual-trades']['get']>[0],
) {
  return {
    queryKey: getOptionsV1UnusualTradesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.options.v1['unusual-trades'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.options.v1)['unusual-trades']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.options.v1)['unusual-trades']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOptionsV1UnusualTradesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.options.v1)['unusual-trades']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOptionsV1UnusualTradesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.options.v1['unusual-trades'].get({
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

export function getOptionsV3QuotesTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.options.v3.quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.options.v3.quotes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['options', '/options/v3/quotes/{ticker}', toValue(params), keyArgs] as const
}

export function getOptionsV3QuotesTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.options.v3.quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.options.v3.quotes>['get']>[0],
) {
  return {
    queryKey: computed(() => getOptionsV3QuotesTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.options.v3
        .quotes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.options.v3.quotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.options.v3.quotes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.options.v3.quotes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOptionsV3QuotesTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOptionsV3QuotesTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.options.v3
          .quotes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOptionsV3TradesTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.options.v3.trades>[0]>,
  options?: Parameters<ReturnType<typeof client.options.v3.trades>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['options', '/options/v3/trades/{ticker}', toValue(params), keyArgs] as const
}

export function getOptionsV3TradesTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.options.v3.trades>[0]>,
  options?: Parameters<ReturnType<typeof client.options.v3.trades>['get']>[0],
) {
  return {
    queryKey: computed(() => getOptionsV3TradesTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.options.v3
        .trades(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.options.v3.trades>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.options.v3.trades>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.options.v3.trades>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOptionsV3TradesTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOptionsV3TradesTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.options.v3
          .trades(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStocksDevTradesTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stocks.dev.trades>[0]>,
  options?: Parameters<ReturnType<typeof client.stocks.dev.trades>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/dev/trades/{ticker}', toValue(params), keyArgs] as const
}

export function getStocksDevTradesTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stocks.dev.trades>[0]>,
  options?: Parameters<ReturnType<typeof client.stocks.dev.trades>['get']>[0],
) {
  return {
    queryKey: computed(() => getStocksDevTradesTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stocks.dev
        .trades(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stocks.dev.trades>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stocks.dev.trades>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stocks.dev.trades>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStocksDevTradesTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getStocksDevTradesTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stocks.dev
          .trades(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getStocksFilings10KVXSectionsQueryOptions(
  options?: Parameters<(typeof client.stocks.filings)['10-K']['vX']['sections']['get']>[0],
) {
  return {
    queryKey: getStocksFilings10KVXSectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stocks.filings['10-K'].vX.sections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.stocks.filings)['10-K']['vX']['sections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.stocks.filings)['10-K']['vX']['sections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStocksFilings10KVXSectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.filings)['10-K']['vX']['sections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStocksFilings10KVXSectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stocks.filings['10-K'].vX.sections.get({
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

export function getStocksFilings10KVX0SectionsQueryKey(
  options?: Parameters<(typeof client.stocks.filings)['10-K']['vX_0']['sections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/filings/10-K/vX_0/sections', keyArgs] as const
}

export function getStocksFilings10KVX0SectionsQueryOptions(
  options?: Parameters<(typeof client.stocks.filings)['10-K']['vX_0']['sections']['get']>[0],
) {
  return {
    queryKey: getStocksFilings10KVX0SectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stocks.filings['10-K'].vX_0.sections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.stocks.filings)['10-K']['vX_0']['sections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.stocks.filings)['10-K']['vX_0']['sections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStocksFilings10KVX0SectionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getStocksFilings10KVX0SectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stocks.filings['10-K'].vX_0.sections.get({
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

export function getStocksFilings8KVXDisclosuresQueryKey(
  options?: Parameters<(typeof client.stocks.filings)['8-K']['vX']['disclosures']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/filings/8-K/vX/disclosures', keyArgs] as const
}

export function getStocksFilings8KVXDisclosuresQueryOptions(
  options?: Parameters<(typeof client.stocks.filings)['8-K']['vX']['disclosures']['get']>[0],
) {
  return {
    queryKey: getStocksFilings8KVXDisclosuresQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stocks.filings['8-K'].vX.disclosures.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.stocks.filings)['8-K']['vX']['disclosures']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.stocks.filings)['8-K']['vX']['disclosures']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStocksFilings8KVXDisclosuresQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getStocksFilings8KVXDisclosuresQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stocks.filings['8-K'].vX.disclosures.get({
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

export function getStocksFilings8KVXTextQueryKey(
  options?: Parameters<(typeof client.stocks.filings)['8-K']['vX']['text']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/filings/8-K/vX/text', keyArgs] as const
}

export function getStocksFilings8KVXTextQueryOptions(
  options?: Parameters<(typeof client.stocks.filings)['8-K']['vX']['text']['get']>[0],
) {
  return {
    queryKey: getStocksFilings8KVXTextQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stocks.filings['8-K'].vX.text.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.stocks.filings)['8-K']['vX']['text']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.stocks.filings)['8-K']['vX']['text']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStocksFilings8KVXTextQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.filings)['8-K']['vX']['text']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStocksFilings8KVXTextQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stocks.filings['8-K'].vX.text.get({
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

export function getStocksFilingsVX13FQueryKey(
  options?: Parameters<(typeof client.stocks.filings.vX)['13-F']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/filings/vX/13-F', keyArgs] as const
}

export function getStocksFilingsVX13FQueryOptions(
  options?: Parameters<(typeof client.stocks.filings.vX)['13-F']['get']>[0],
) {
  return {
    queryKey: getStocksFilingsVX13FQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stocks.filings.vX['13-F'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.stocks.filings.vX)['13-F']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.stocks.filings.vX)['13-F']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStocksFilingsVX13FQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.filings.vX)['13-F']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStocksFilingsVX13FQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stocks.filings.vX['13-F'].get({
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

export function getStocksFilingsVXForm3QueryKey(
  options?: Parameters<(typeof client.stocks.filings.vX)['form-3']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/filings/vX/form-3', keyArgs] as const
}

export function getStocksFilingsVXForm3QueryOptions(
  options?: Parameters<(typeof client.stocks.filings.vX)['form-3']['get']>[0],
) {
  return {
    queryKey: getStocksFilingsVXForm3QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stocks.filings.vX['form-3'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-3']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-3']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStocksFilingsVXForm3QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.filings.vX)['form-3']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStocksFilingsVXForm3QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stocks.filings.vX['form-3'].get({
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

export function getStocksFilingsVXForm4QueryKey(
  options?: Parameters<(typeof client.stocks.filings.vX)['form-4']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/filings/vX/form-4', keyArgs] as const
}

export function getStocksFilingsVXForm4QueryOptions(
  options?: Parameters<(typeof client.stocks.filings.vX)['form-4']['get']>[0],
) {
  return {
    queryKey: getStocksFilingsVXForm4QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stocks.filings.vX['form-4'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-4']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-4']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStocksFilingsVXForm4QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.filings.vX)['form-4']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStocksFilingsVXForm4QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stocks.filings.vX['form-4'].get({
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

export function getStocksFilingsVXForm5QueryKey(
  options?: Parameters<(typeof client.stocks.filings.vX)['form-5']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/filings/vX/form-5', keyArgs] as const
}

export function getStocksFilingsVXForm5QueryOptions(
  options?: Parameters<(typeof client.stocks.filings.vX)['form-5']['get']>[0],
) {
  return {
    queryKey: getStocksFilingsVXForm5QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stocks.filings.vX['form-5'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-5']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.stocks.filings.vX)['form-5']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStocksFilingsVXForm5QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.filings.vX)['form-5']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStocksFilingsVXForm5QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stocks.filings.vX['form-5'].get({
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

export function getStocksFilingsVXIndexQueryKey(
  options?: Parameters<typeof client.stocks.filings.vX.index.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/filings/vX/index', keyArgs] as const
}

export function getStocksFilingsVXIndexQueryOptions(
  options?: Parameters<typeof client.stocks.filings.vX.index.get>[0],
) {
  return {
    queryKey: getStocksFilingsVXIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stocks.filings.vX.index.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.stocks.filings.vX.index.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.stocks.filings.vX.index.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStocksFilingsVXIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.filings.vX.index.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStocksFilingsVXIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stocks.filings.vX.index.get({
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

export function getStocksFilingsVXRiskFactorsQueryKey(
  options?: Parameters<(typeof client.stocks.filings.vX)['risk-factors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/filings/vX/risk-factors', keyArgs] as const
}

export function getStocksFilingsVXRiskFactorsQueryOptions(
  options?: Parameters<(typeof client.stocks.filings.vX)['risk-factors']['get']>[0],
) {
  return {
    queryKey: getStocksFilingsVXRiskFactorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stocks.filings.vX['risk-factors'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.stocks.filings.vX)['risk-factors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.stocks.filings.vX)['risk-factors']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStocksFilingsVXRiskFactorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.filings.vX)['risk-factors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStocksFilingsVXRiskFactorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stocks.filings.vX['risk-factors'].get({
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

export function getStocksFinancialsV1BalanceSheetsQueryKey(
  options?: Parameters<(typeof client.stocks.financials.v1)['balance-sheets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/financials/v1/balance-sheets', keyArgs] as const
}

export function getStocksFinancialsV1BalanceSheetsQueryOptions(
  options?: Parameters<(typeof client.stocks.financials.v1)['balance-sheets']['get']>[0],
) {
  return {
    queryKey: getStocksFinancialsV1BalanceSheetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stocks.financials.v1['balance-sheets'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.stocks.financials.v1)['balance-sheets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.stocks.financials.v1)['balance-sheets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStocksFinancialsV1BalanceSheetsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getStocksFinancialsV1BalanceSheetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stocks.financials.v1['balance-sheets'].get({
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

export function getStocksFinancialsV1CashFlowStatementsQueryKey(
  options?: Parameters<(typeof client.stocks.financials.v1)['cash-flow-statements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/financials/v1/cash-flow-statements', keyArgs] as const
}

export function getStocksFinancialsV1CashFlowStatementsQueryOptions(
  options?: Parameters<(typeof client.stocks.financials.v1)['cash-flow-statements']['get']>[0],
) {
  return {
    queryKey: getStocksFinancialsV1CashFlowStatementsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stocks.financials.v1['cash-flow-statements'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.stocks.financials.v1)['cash-flow-statements']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.stocks.financials.v1)['cash-flow-statements']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStocksFinancialsV1CashFlowStatementsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getStocksFinancialsV1CashFlowStatementsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stocks.financials.v1['cash-flow-statements'].get({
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

export function getStocksFinancialsV1IncomeStatementsQueryKey(
  options?: Parameters<(typeof client.stocks.financials.v1)['income-statements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/financials/v1/income-statements', keyArgs] as const
}

export function getStocksFinancialsV1IncomeStatementsQueryOptions(
  options?: Parameters<(typeof client.stocks.financials.v1)['income-statements']['get']>[0],
) {
  return {
    queryKey: getStocksFinancialsV1IncomeStatementsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stocks.financials.v1['income-statements'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.stocks.financials.v1)['income-statements']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.stocks.financials.v1)['income-statements']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStocksFinancialsV1IncomeStatementsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getStocksFinancialsV1IncomeStatementsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stocks.financials.v1['income-statements'].get({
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

export function getStocksFinancialsV1RatiosQueryKey(
  options?: Parameters<typeof client.stocks.financials.v1.ratios.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/financials/v1/ratios', keyArgs] as const
}

export function getStocksFinancialsV1RatiosQueryOptions(
  options?: Parameters<typeof client.stocks.financials.v1.ratios.get>[0],
) {
  return {
    queryKey: getStocksFinancialsV1RatiosQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stocks.financials.v1.ratios.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.stocks.financials.v1.ratios.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.stocks.financials.v1.ratios.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStocksFinancialsV1RatiosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.financials.v1.ratios.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStocksFinancialsV1RatiosQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stocks.financials.v1.ratios.get({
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

export function getStocksInsidersVXActivityQueryKey(
  options?: Parameters<typeof client.stocks.insiders.vX.activity.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/insiders/vX/activity', keyArgs] as const
}

export function getStocksInsidersVXActivityQueryOptions(
  options?: Parameters<typeof client.stocks.insiders.vX.activity.get>[0],
) {
  return {
    queryKey: getStocksInsidersVXActivityQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stocks.insiders.vX.activity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.stocks.insiders.vX.activity.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.stocks.insiders.vX.activity.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStocksInsidersVXActivityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.insiders.vX.activity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStocksInsidersVXActivityQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stocks.insiders.vX.activity.get({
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

export function getStocksInsidersVXHoldingsQueryKey(
  options?: Parameters<typeof client.stocks.insiders.vX.holdings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/insiders/vX/holdings', keyArgs] as const
}

export function getStocksInsidersVXHoldingsQueryOptions(
  options?: Parameters<typeof client.stocks.insiders.vX.holdings.get>[0],
) {
  return {
    queryKey: getStocksInsidersVXHoldingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stocks.insiders.vX.holdings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.stocks.insiders.vX.holdings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.stocks.insiders.vX.holdings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStocksInsidersVXHoldingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.insiders.vX.holdings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStocksInsidersVXHoldingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stocks.insiders.vX.holdings.get({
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

export function getStocksTaxonomiesVXDisclosuresQueryKey(
  options?: Parameters<typeof client.stocks.taxonomies.vX.disclosures.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/taxonomies/vX/disclosures', keyArgs] as const
}

export function getStocksTaxonomiesVXDisclosuresQueryOptions(
  options?: Parameters<typeof client.stocks.taxonomies.vX.disclosures.get>[0],
) {
  return {
    queryKey: getStocksTaxonomiesVXDisclosuresQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stocks.taxonomies.vX.disclosures.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.stocks.taxonomies.vX.disclosures.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.stocks.taxonomies.vX.disclosures.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStocksTaxonomiesVXDisclosuresQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getStocksTaxonomiesVXDisclosuresQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stocks.taxonomies.vX.disclosures.get({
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

export function getStocksTaxonomiesVXRiskFactorsQueryKey(
  options?: Parameters<(typeof client.stocks.taxonomies.vX)['risk-factors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/taxonomies/vX/risk-factors', keyArgs] as const
}

export function getStocksTaxonomiesVXRiskFactorsQueryOptions(
  options?: Parameters<(typeof client.stocks.taxonomies.vX)['risk-factors']['get']>[0],
) {
  return {
    queryKey: getStocksTaxonomiesVXRiskFactorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stocks.taxonomies.vX['risk-factors'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.stocks.taxonomies.vX)['risk-factors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.stocks.taxonomies.vX)['risk-factors']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStocksTaxonomiesVXRiskFactorsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getStocksTaxonomiesVXRiskFactorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stocks.taxonomies.vX['risk-factors'].get({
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

export function getStocksV1DividendsQueryKey(
  options?: Parameters<typeof client.stocks.v1.dividends.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/v1/dividends', keyArgs] as const
}

export function getStocksV1DividendsQueryOptions(
  options?: Parameters<typeof client.stocks.v1.dividends.get>[0],
) {
  return {
    queryKey: getStocksV1DividendsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stocks.v1.dividends.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.stocks.v1.dividends.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.stocks.v1.dividends.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStocksV1DividendsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.v1.dividends.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStocksV1DividendsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stocks.v1.dividends.get({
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

export function getStocksV1ExchangesQueryKey(
  options?: Parameters<typeof client.stocks.v1.exchanges.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/v1/exchanges', keyArgs] as const
}

export function getStocksV1ExchangesQueryOptions(
  options?: Parameters<typeof client.stocks.v1.exchanges.get>[0],
) {
  return {
    queryKey: getStocksV1ExchangesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stocks.v1.exchanges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.stocks.v1.exchanges.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.stocks.v1.exchanges.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStocksV1ExchangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.v1.exchanges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStocksV1ExchangesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stocks.v1.exchanges.get({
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

export function getStocksV1ShortInterestQueryKey(
  options?: Parameters<(typeof client.stocks.v1)['short-interest']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/v1/short-interest', keyArgs] as const
}

export function getStocksV1ShortInterestQueryOptions(
  options?: Parameters<(typeof client.stocks.v1)['short-interest']['get']>[0],
) {
  return {
    queryKey: getStocksV1ShortInterestQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stocks.v1['short-interest'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.stocks.v1)['short-interest']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.stocks.v1)['short-interest']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStocksV1ShortInterestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.v1)['short-interest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStocksV1ShortInterestQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stocks.v1['short-interest'].get({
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

export function getStocksV1ShortVolumeQueryKey(
  options?: Parameters<(typeof client.stocks.v1)['short-volume']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/v1/short-volume', keyArgs] as const
}

export function getStocksV1ShortVolumeQueryOptions(
  options?: Parameters<(typeof client.stocks.v1)['short-volume']['get']>[0],
) {
  return {
    queryKey: getStocksV1ShortVolumeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stocks.v1['short-volume'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.stocks.v1)['short-volume']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.stocks.v1)['short-volume']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStocksV1ShortVolumeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stocks.v1)['short-volume']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStocksV1ShortVolumeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stocks.v1['short-volume'].get({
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

export function getStocksV1SplitsQueryKey(
  options?: Parameters<typeof client.stocks.v1.splits.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/v1/splits', keyArgs] as const
}

export function getStocksV1SplitsQueryOptions(
  options?: Parameters<typeof client.stocks.v1.splits.get>[0],
) {
  return {
    queryKey: getStocksV1SplitsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stocks.v1.splits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStocksV1Splits<
  TData = Extract<Awaited<ReturnType<typeof client.stocks.v1.splits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stocks.v1.splits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stocks.v1.splits.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stocks.v1.splits.get>>, { error: null }>['data'],
          ReturnType<typeof getStocksV1SplitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.v1.splits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStocksV1SplitsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stocks.v1.splits.get({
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

export function getStocksVXFloatQueryKey(
  options?: Parameters<typeof client.stocks.vX.float.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stocks', '/stocks/vX/float', keyArgs] as const
}

export function getStocksVXFloatQueryOptions(
  options?: Parameters<typeof client.stocks.vX.float.get>[0],
) {
  return {
    queryKey: getStocksVXFloatQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stocks.vX.float.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStocksVXFloat<
  TData = Extract<Awaited<ReturnType<typeof client.stocks.vX.float.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stocks.vX.float.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stocks.vX.float.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stocks.vX.float.get>>, { error: null }>['data'],
          ReturnType<typeof getStocksVXFloatQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stocks.vX.float.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStocksVXFloatQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stocks.vX.float.get({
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

export function getTmxV1CorporateEventsQueryKey(
  options?: Parameters<(typeof client.tmx.v1)['corporate-events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tmx', '/tmx/v1/corporate-events', keyArgs] as const
}

export function getTmxV1CorporateEventsQueryOptions(
  options?: Parameters<(typeof client.tmx.v1)['corporate-events']['get']>[0],
) {
  return {
    queryKey: getTmxV1CorporateEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tmx.v1['corporate-events'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tmx.v1)['corporate-events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.tmx.v1)['corporate-events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTmxV1CorporateEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tmx.v1)['corporate-events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTmxV1CorporateEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tmx.v1['corporate-events'].get({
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

export function getV1ConversionFromToQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.conversion>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.conversion>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.conversion>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/conversion/{from}/{to}', toValue(params), toValue(params2), keyArgs] as const
}

export function getV1ConversionFromToQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.conversion>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.conversion>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.conversion>>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ConversionFromToQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .conversion(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.conversion>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.conversion>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.conversion>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.conversion>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ConversionFromToQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1ConversionFromToQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .conversion(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1HistoricCryptoFromToDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.historic.crypto>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.historic.crypto>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.historic.crypto>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.historic.crypto>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/historic/crypto/{from}/{to}/{date}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getV1HistoricCryptoFromToDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.historic.crypto>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.historic.crypto>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.historic.crypto>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.historic.crypto>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1HistoricCryptoFromToDateQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.historic
        .crypto(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.historic.crypto>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.historic.crypto>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.historic.crypto>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.v1.historic.crypto>>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.v1.historic.crypto>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1HistoricCryptoFromToDateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1HistoricCryptoFromToDateQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.historic
          .crypto(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1HistoricForexFromToDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.historic.forex>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.historic.forex>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1.historic.forex>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.historic.forex>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/historic/forex/{from}/{to}/{date}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getV1HistoricForexFromToDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.historic.forex>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.historic.forex>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1.historic.forex>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.historic.forex>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1HistoricForexFromToDateQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.historic
        .forex(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.historic.forex>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.historic.forex>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v1.historic.forex>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.historic.forex>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.historic.forex>>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1HistoricForexFromToDateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1HistoricForexFromToDateQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.historic
          .forex(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1IndicatorsEmaCryptoTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.ema>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/ema/{cryptoTicker}', toValue(params), keyArgs] as const
}

export function getV1IndicatorsEmaCryptoTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.ema>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1IndicatorsEmaCryptoTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.indicators
        .ema(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.ema>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IndicatorsEmaCryptoTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1IndicatorsEmaCryptoTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.indicators
          .ema(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1IndicatorsEmaFxTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.ema>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/ema/{fxTicker}', toValue(params), keyArgs] as const
}

export function getV1IndicatorsEmaFxTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.ema>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1IndicatorsEmaFxTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.indicators
        .ema(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.ema>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IndicatorsEmaFxTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1IndicatorsEmaFxTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.indicators
          .ema(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1IndicatorsEmaIndicesTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.ema>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/ema/{indicesTicker}', toValue(params), keyArgs] as const
}

export function getV1IndicatorsEmaIndicesTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.ema>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1IndicatorsEmaIndicesTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.indicators
        .ema(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.ema>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IndicatorsEmaIndicesTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1IndicatorsEmaIndicesTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.indicators
          .ema(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1IndicatorsEmaOptionsTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.ema>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/ema/{optionsTicker}', toValue(params), keyArgs] as const
}

export function getV1IndicatorsEmaOptionsTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.ema>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1IndicatorsEmaOptionsTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.indicators
        .ema(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.ema>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IndicatorsEmaOptionsTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1IndicatorsEmaOptionsTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.indicators
          .ema(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1IndicatorsEmaStockTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.ema>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/ema/{stockTicker}', toValue(params), keyArgs] as const
}

export function getV1IndicatorsEmaStockTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.ema>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.ema>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1IndicatorsEmaStockTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.indicators
        .ema(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.ema>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.ema>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IndicatorsEmaStockTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1IndicatorsEmaStockTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.indicators
          .ema(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1IndicatorsMacdCryptoTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.macd>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/macd/{cryptoTicker}', toValue(params), keyArgs] as const
}

export function getV1IndicatorsMacdCryptoTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.macd>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1IndicatorsMacdCryptoTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.indicators
        .macd(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.macd>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IndicatorsMacdCryptoTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1IndicatorsMacdCryptoTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.indicators
          .macd(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1IndicatorsMacdFxTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.macd>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/macd/{fxTicker}', toValue(params), keyArgs] as const
}

export function getV1IndicatorsMacdFxTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.macd>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1IndicatorsMacdFxTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.indicators
        .macd(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.macd>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IndicatorsMacdFxTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1IndicatorsMacdFxTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.indicators
          .macd(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1IndicatorsMacdIndicesTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.macd>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/macd/{indicesTicker}', toValue(params), keyArgs] as const
}

export function getV1IndicatorsMacdIndicesTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.macd>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1IndicatorsMacdIndicesTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.indicators
        .macd(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.macd>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IndicatorsMacdIndicesTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1IndicatorsMacdIndicesTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.indicators
          .macd(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1IndicatorsMacdOptionsTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.macd>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/macd/{optionsTicker}', toValue(params), keyArgs] as const
}

export function getV1IndicatorsMacdOptionsTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.macd>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1IndicatorsMacdOptionsTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.indicators
        .macd(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.macd>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IndicatorsMacdOptionsTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1IndicatorsMacdOptionsTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.indicators
          .macd(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1IndicatorsMacdStockTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.macd>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/macd/{stockTicker}', toValue(params), keyArgs] as const
}

export function getV1IndicatorsMacdStockTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.macd>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.macd>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1IndicatorsMacdStockTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.indicators
        .macd(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.macd>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.macd>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IndicatorsMacdStockTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1IndicatorsMacdStockTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.indicators
          .macd(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1IndicatorsRsiCryptoTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.rsi>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/rsi/{cryptoTicker}', toValue(params), keyArgs] as const
}

export function getV1IndicatorsRsiCryptoTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.rsi>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1IndicatorsRsiCryptoTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.indicators
        .rsi(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.rsi>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IndicatorsRsiCryptoTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1IndicatorsRsiCryptoTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.indicators
          .rsi(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1IndicatorsRsiFxTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.rsi>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/rsi/{fxTicker}', toValue(params), keyArgs] as const
}

export function getV1IndicatorsRsiFxTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.rsi>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1IndicatorsRsiFxTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.indicators
        .rsi(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.rsi>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IndicatorsRsiFxTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1IndicatorsRsiFxTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.indicators
          .rsi(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1IndicatorsRsiIndicesTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.rsi>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/rsi/{indicesTicker}', toValue(params), keyArgs] as const
}

export function getV1IndicatorsRsiIndicesTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.rsi>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1IndicatorsRsiIndicesTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.indicators
        .rsi(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.rsi>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IndicatorsRsiIndicesTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1IndicatorsRsiIndicesTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.indicators
          .rsi(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1IndicatorsRsiOptionsTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.rsi>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/rsi/{optionsTicker}', toValue(params), keyArgs] as const
}

export function getV1IndicatorsRsiOptionsTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.rsi>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1IndicatorsRsiOptionsTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.indicators
        .rsi(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.rsi>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IndicatorsRsiOptionsTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1IndicatorsRsiOptionsTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.indicators
          .rsi(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1IndicatorsRsiStockTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.rsi>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/rsi/{stockTicker}', toValue(params), keyArgs] as const
}

export function getV1IndicatorsRsiStockTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.rsi>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.rsi>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1IndicatorsRsiStockTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.indicators
        .rsi(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.rsi>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.rsi>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IndicatorsRsiStockTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1IndicatorsRsiStockTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.indicators
          .rsi(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1IndicatorsSmaCryptoTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.sma>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/sma/{cryptoTicker}', toValue(params), keyArgs] as const
}

export function getV1IndicatorsSmaCryptoTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.sma>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1IndicatorsSmaCryptoTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.indicators
        .sma(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.sma>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IndicatorsSmaCryptoTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1IndicatorsSmaCryptoTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.indicators
          .sma(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1IndicatorsSmaFxTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.sma>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/sma/{fxTicker}', toValue(params), keyArgs] as const
}

export function getV1IndicatorsSmaFxTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.sma>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1IndicatorsSmaFxTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.indicators
        .sma(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.sma>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IndicatorsSmaFxTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1IndicatorsSmaFxTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.indicators
          .sma(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1IndicatorsSmaIndicesTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.sma>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/sma/{indicesTicker}', toValue(params), keyArgs] as const
}

export function getV1IndicatorsSmaIndicesTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.sma>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1IndicatorsSmaIndicesTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.indicators
        .sma(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.sma>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IndicatorsSmaIndicesTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1IndicatorsSmaIndicesTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.indicators
          .sma(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1IndicatorsSmaOptionsTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.sma>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/sma/{optionsTicker}', toValue(params), keyArgs] as const
}

export function getV1IndicatorsSmaOptionsTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.sma>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1IndicatorsSmaOptionsTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.indicators
        .sma(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.sma>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IndicatorsSmaOptionsTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1IndicatorsSmaOptionsTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.indicators
          .sma(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1IndicatorsSmaStockTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.sma>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indicators/sma/{stockTicker}', toValue(params), keyArgs] as const
}

export function getV1IndicatorsSmaStockTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.sma>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indicators.sma>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1IndicatorsSmaStockTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.indicators
        .sma(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indicators.sma>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indicators.sma>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IndicatorsSmaStockTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1IndicatorsSmaStockTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.indicators
          .sma(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1LastCryptoFromToQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.last.crypto>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.last.crypto>>[0]>,
) {
  return ['v1', '/v1/last/crypto/{from}/{to}', toValue(params), toValue(params2)] as const
}

export function getV1LastCryptoFromToQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.last.crypto>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.last.crypto>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.last.crypto>>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1LastCryptoFromToQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.last
        .crypto(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.last.crypto>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.last.crypto>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.last.crypto>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.last.crypto>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1LastCryptoFromToQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1LastCryptoFromToQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.last
          .crypto(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1LastQuoteCurrenciesFromToQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.last_quote.currencies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.last_quote.currencies>>[0]>,
) {
  return ['v1', '/v1/last_quote/currencies/{from}/{to}', toValue(params), toValue(params2)] as const
}

export function getV1LastQuoteCurrenciesFromToQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.last_quote.currencies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.last_quote.currencies>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.last_quote.currencies>>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1LastQuoteCurrenciesFromToQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.last_quote
        .currencies(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.last_quote.currencies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.last_quote.currencies>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.last_quote.currencies>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.last_quote.currencies>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1LastQuoteCurrenciesFromToQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1LastQuoteCurrenciesFromToQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.last_quote
          .currencies(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1MarketstatusNowQueryKey() {
  return ['v1', '/v1/marketstatus/now'] as const
}

export function getV1MarketstatusNowQueryOptions(
  options?: Parameters<typeof client.v1.marketstatus.now.get>[0],
) {
  return {
    queryKey: getV1MarketstatusNowQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.marketstatus.now.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.marketstatus.now.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.marketstatus.now.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1MarketstatusNowQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.marketstatus.now.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1MarketstatusNowQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.marketstatus.now.get({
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

export function getV1MarketstatusUpcomingQueryKey() {
  return ['v1', '/v1/marketstatus/upcoming'] as const
}

export function getV1MarketstatusUpcomingQueryOptions(
  options?: Parameters<typeof client.v1.marketstatus.upcoming.get>[0],
) {
  return {
    queryKey: getV1MarketstatusUpcomingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.marketstatus.upcoming.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.marketstatus.upcoming.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.marketstatus.upcoming.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1MarketstatusUpcomingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.marketstatus.upcoming.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1MarketstatusUpcomingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.marketstatus.upcoming.get({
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

export function getV1OpenCloseCryptoFromToDateQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['open-close']['crypto']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.v1)['open-close']['crypto']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.v1)['open-close']['crypto']>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']['crypto']>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/open-close/crypto/{from}/{to}/{date}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getV1OpenCloseCryptoFromToDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['open-close']['crypto']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.v1)['open-close']['crypto']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.v1)['open-close']['crypto']>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']['crypto']>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1OpenCloseCryptoFromToDateQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['open-close']
        .crypto(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['open-close']['crypto']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.v1)['open-close']['crypto']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client.v1)['open-close']['crypto']>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client.v1)['open-close']['crypto']>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client.v1)['open-close']['crypto']>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OpenCloseCryptoFromToDateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OpenCloseCryptoFromToDateQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['open-close']
          .crypto(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OpenCloseIndicesTickerDateQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['open-close']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.v1)['open-close']>>[0]>,
) {
  return ['v1', '/v1/open-close/{indicesTicker}/{date}', toValue(params), toValue(params2)] as const
}

export function getV1OpenCloseIndicesTickerDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['open-close']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.v1)['open-close']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1OpenCloseIndicesTickerDateQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['open-close'](toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['open-close']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.v1)['open-close']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OpenCloseIndicesTickerDateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1OpenCloseIndicesTickerDateQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['open-close'](toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OpenCloseOptionsTickerDateQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['open-close']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.v1)['open-close']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/open-close/{optionsTicker}/{date}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1OpenCloseOptionsTickerDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['open-close']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.v1)['open-close']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1OpenCloseOptionsTickerDateQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['open-close'](toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['open-close']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.v1)['open-close']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OpenCloseOptionsTickerDateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OpenCloseOptionsTickerDateQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['open-close'](toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OpenCloseStocksTickerDateQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['open-close']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.v1)['open-close']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/open-close/{stocksTicker}/{date}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1OpenCloseStocksTickerDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['open-close']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.v1)['open-close']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1OpenCloseStocksTickerDateQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['open-close'](toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['open-close']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.v1)['open-close']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['open-close']>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OpenCloseStocksTickerDateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1OpenCloseStocksTickerDateQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['open-close'](toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getV1ReferenceIposQueryOptions(
  options?: Parameters<typeof client.v1.reference.ipos.get>[0],
) {
  return {
    queryKey: getV1ReferenceIposQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.reference.ipos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.reference.ipos.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.reference.ipos.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ReferenceIposQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.reference.ipos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ReferenceIposQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.reference.ipos.get({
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

export function getV1ReferenceSecFilingsQueryKey(
  options?: Parameters<typeof client.v1.reference.sec.filings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/reference/sec/filings', keyArgs] as const
}

export function getV1ReferenceSecFilingsQueryOptions(
  options?: Parameters<typeof client.v1.reference.sec.filings.get>[0],
) {
  return {
    queryKey: getV1ReferenceSecFilingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.reference.sec.filings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.reference.sec.filings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.reference.sec.filings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ReferenceSecFilingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.reference.sec.filings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ReferenceSecFilingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.reference.sec.filings.get({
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

export function getV1ReferenceSecFilingsFilingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reference.sec.filings>[0]>,
) {
  return ['v1', '/v1/reference/sec/filings/{filing_id}', toValue(params)] as const
}

export function getV1ReferenceSecFilingsFilingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reference.sec.filings>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.reference.sec.filings>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ReferenceSecFilingsFilingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.reference.sec
        .filings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reference.sec.filings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ReferenceSecFilingsFilingIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1ReferenceSecFilingsFilingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.reference.sec
          .filings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ReferenceSecFilingsFilingIdFilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reference.sec.filings>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.reference.sec.filings>['files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/reference/sec/filings/{filing_id}/files', toValue(params), keyArgs] as const
}

export function getV1ReferenceSecFilingsFilingIdFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reference.sec.filings>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.reference.sec.filings>['files']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ReferenceSecFilingsFilingIdFilesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.reference.sec
        .filings(toValue(params))
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reference.sec.filings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ReferenceSecFilingsFilingIdFilesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1ReferenceSecFilingsFilingIdFilesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.reference.sec
          .filings(toValue(params))
          .files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ReferenceSecFilingsFilingIdFilesFileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reference.sec.filings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.reference.sec.filings>['files']>[0]
  >,
) {
  return [
    'v1',
    '/v1/reference/sec/filings/{filing_id}/files/{file_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1ReferenceSecFilingsFilingIdFilesFileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reference.sec.filings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.reference.sec.filings>['files']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['files']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1ReferenceSecFilingsFilingIdFilesFileIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.reference.sec
        .filings(toValue(params))
        .files(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.reference.sec.filings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.reference.sec.filings>['files']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.reference.sec.filings>['files']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ReferenceSecFilingsFilingIdFilesFileIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1ReferenceSecFilingsFilingIdFilesFileIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.reference.sec
          .filings(toValue(params))
          .files(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1RelatedCompaniesTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['related-companies']>[0]>,
) {
  return ['v1', '/v1/related-companies/{ticker}', toValue(params)] as const
}

export function getV1RelatedCompaniesTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['related-companies']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v1)['related-companies']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1RelatedCompaniesTickerQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['related-companies'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['related-companies']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['related-companies']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['related-companies']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1RelatedCompaniesTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1RelatedCompaniesTickerQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['related-companies'](toValue(params)).get({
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

export function getV2AggsGroupedLocaleGlobalMarketCryptoDateQueryKey(
  params: MaybeRefOrGetter<
    Parameters<typeof client.v2.aggs.grouped.locale.global.market.crypto>[0]
  >,
  options?: Parameters<
    ReturnType<typeof client.v2.aggs.grouped.locale.global.market.crypto>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/aggs/grouped/locale/global/market/crypto/{date}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2AggsGroupedLocaleGlobalMarketCryptoDateQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.v2.aggs.grouped.locale.global.market.crypto>[0]
  >,
  options?: Parameters<
    ReturnType<typeof client.v2.aggs.grouped.locale.global.market.crypto>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV2AggsGroupedLocaleGlobalMarketCryptoDateQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.aggs.grouped.locale.global.market
        .crypto(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.v2.aggs.grouped.locale.global.market.crypto>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v2.aggs.grouped.locale.global.market.crypto>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v2.aggs.grouped.locale.global.market.crypto>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AggsGroupedLocaleGlobalMarketCryptoDateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2AggsGroupedLocaleGlobalMarketCryptoDateQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.aggs.grouped.locale.global.market
          .crypto(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2AggsGroupedLocaleGlobalMarketFxDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.grouped.locale.global.market.fx>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.aggs.grouped.locale.global.market.fx>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/aggs/grouped/locale/global/market/fx/{date}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2AggsGroupedLocaleGlobalMarketFxDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.grouped.locale.global.market.fx>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.aggs.grouped.locale.global.market.fx>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AggsGroupedLocaleGlobalMarketFxDateQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.aggs.grouped.locale.global.market
        .fx(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.grouped.locale.global.market.fx>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.global.market.fx>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.global.market.fx>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AggsGroupedLocaleGlobalMarketFxDateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2AggsGroupedLocaleGlobalMarketFxDateQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.aggs.grouped.locale.global.market
          .fx(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2AggsGroupedLocaleUsMarketStocksDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.grouped.locale.us.market.stocks>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.aggs.grouped.locale.us.market.stocks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/aggs/grouped/locale/us/market/stocks/{date}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2AggsGroupedLocaleUsMarketStocksDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.grouped.locale.us.market.stocks>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.aggs.grouped.locale.us.market.stocks>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AggsGroupedLocaleUsMarketStocksDateQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.aggs.grouped.locale.us.market
        .stocks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.grouped.locale.us.market.stocks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.us.market.stocks>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.aggs.grouped.locale.us.market.stocks>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AggsGroupedLocaleUsMarketStocksDateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2AggsGroupedLocaleUsMarketStocksDateQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.aggs.grouped.locale.us.market
          .stocks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2AggsTickerCryptoTickerPrevQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/aggs/ticker/{cryptoTicker}/prev', toValue(params), keyArgs] as const
}

export function getV2AggsTickerCryptoTickerPrevQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AggsTickerCryptoTickerPrevQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.aggs
        .ticker(toValue(params))
        .prev.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AggsTickerCryptoTickerPrevQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2AggsTickerCryptoTickerPrevQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.aggs
          .ticker(toValue(params))
          .prev.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2AggsTickerCryptoTickerRangeMultiplierTimespanFromToQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
    keyArgs,
  ] as const
}

export function getV2AggsTickerCryptoTickerRangeMultiplierTimespanFromToQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2AggsTickerCryptoTickerRangeMultiplierTimespanFromToQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.aggs
        .ticker(toValue(params))
        .range(toValue(params2))(toValue(params3))(toValue(params4))(toValue(params5))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV2AggsTickerCryptoTickerRangeMultiplierTimespanFromToQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2AggsTickerCryptoTickerRangeMultiplierTimespanFromToQueryKey(
          params,
          params2,
          params3,
          params4,
          params5,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.aggs
          .ticker(toValue(params))
          .range(toValue(params2))(toValue(params3))(toValue(params4))(toValue(params5))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2AggsTickerForexTickerPrevQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/aggs/ticker/{forexTicker}/prev', toValue(params), keyArgs] as const
}

export function getV2AggsTickerForexTickerPrevQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AggsTickerForexTickerPrevQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.aggs
        .ticker(toValue(params))
        .prev.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AggsTickerForexTickerPrevQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2AggsTickerForexTickerPrevQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.aggs
          .ticker(toValue(params))
          .prev.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2AggsTickerForexTickerRangeMultiplierTimespanFromToQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
    keyArgs,
  ] as const
}

export function getV2AggsTickerForexTickerRangeMultiplierTimespanFromToQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2AggsTickerForexTickerRangeMultiplierTimespanFromToQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.aggs
        .ticker(toValue(params))
        .range(toValue(params2))(toValue(params3))(toValue(params4))(toValue(params5))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV2AggsTickerForexTickerRangeMultiplierTimespanFromToQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2AggsTickerForexTickerRangeMultiplierTimespanFromToQueryKey(
          params,
          params2,
          params3,
          params4,
          params5,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.aggs
          .ticker(toValue(params))
          .range(toValue(params2))(toValue(params3))(toValue(params4))(toValue(params5))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2AggsTickerIndicesTickerPrevQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
) {
  return ['v2', '/v2/aggs/ticker/{indicesTicker}/prev', toValue(params)] as const
}

export function getV2AggsTickerIndicesTickerPrevQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AggsTickerIndicesTickerPrevQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.aggs
        .ticker(toValue(params))
        .prev.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AggsTickerIndicesTickerPrevQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2AggsTickerIndicesTickerPrevQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.aggs
          .ticker(toValue(params))
          .prev.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2AggsTickerIndicesTickerRangeMultiplierTimespanFromToQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
    keyArgs,
  ] as const
}

export function getV2AggsTickerIndicesTickerRangeMultiplierTimespanFromToQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2AggsTickerIndicesTickerRangeMultiplierTimespanFromToQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.aggs
        .ticker(toValue(params))
        .range(toValue(params2))(toValue(params3))(toValue(params4))(toValue(params5))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV2AggsTickerIndicesTickerRangeMultiplierTimespanFromToQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2AggsTickerIndicesTickerRangeMultiplierTimespanFromToQueryKey(
          params,
          params2,
          params3,
          params4,
          params5,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.aggs
          .ticker(toValue(params))
          .range(toValue(params2))(toValue(params3))(toValue(params4))(toValue(params5))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2AggsTickerOptionsTickerPrevQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/aggs/ticker/{optionsTicker}/prev', toValue(params), keyArgs] as const
}

export function getV2AggsTickerOptionsTickerPrevQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AggsTickerOptionsTickerPrevQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.aggs
        .ticker(toValue(params))
        .prev.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AggsTickerOptionsTickerPrevQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2AggsTickerOptionsTickerPrevQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.aggs
          .ticker(toValue(params))
          .prev.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2AggsTickerOptionsTickerRangeMultiplierTimespanFromToQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
    keyArgs,
  ] as const
}

export function getV2AggsTickerOptionsTickerRangeMultiplierTimespanFromToQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2AggsTickerOptionsTickerRangeMultiplierTimespanFromToQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.aggs
        .ticker(toValue(params))
        .range(toValue(params2))(toValue(params3))(toValue(params4))(toValue(params5))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV2AggsTickerOptionsTickerRangeMultiplierTimespanFromToQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2AggsTickerOptionsTickerRangeMultiplierTimespanFromToQueryKey(
          params,
          params2,
          params3,
          params4,
          params5,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.aggs
          .ticker(toValue(params))
          .range(toValue(params2))(toValue(params3))(toValue(params4))(toValue(params5))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2AggsTickerStocksTickerPrevQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/aggs/ticker/{stocksTicker}/prev', toValue(params), keyArgs] as const
}

export function getV2AggsTickerStocksTickerPrevQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AggsTickerStocksTickerPrevQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.aggs
        .ticker(toValue(params))
        .prev.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['prev']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AggsTickerStocksTickerPrevQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2AggsTickerStocksTickerPrevQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.aggs
          .ticker(toValue(params))
          .prev.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2AggsTickerStocksTickerRangeMultiplierTimespanFromToQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
    keyArgs,
  ] as const
}

export function getV2AggsTickerStocksTickerRangeMultiplierTimespanFromToQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2AggsTickerStocksTickerRangeMultiplierTimespanFromToQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.aggs
        .ticker(toValue(params))
        .range(toValue(params2))(toValue(params3))(toValue(params4))(toValue(params5))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aggs.ticker>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.aggs.ticker>['range']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v2.aggs.ticker>['range']>>>
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV2AggsTickerStocksTickerRangeMultiplierTimespanFromToQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2AggsTickerStocksTickerRangeMultiplierTimespanFromToQueryKey(
          params,
          params2,
          params3,
          params4,
          params5,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.aggs
          .ticker(toValue(params))
          .range(toValue(params2))(toValue(params3))(toValue(params4))(toValue(params5))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2LastNbboStocksTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.last.nbbo>[0]>,
) {
  return ['v2', '/v2/last/nbbo/{stocksTicker}', toValue(params)] as const
}

export function getV2LastNbboStocksTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.last.nbbo>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.last.nbbo>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2LastNbboStocksTickerQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.last
        .nbbo(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.last.nbbo>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.last.nbbo>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.last.nbbo>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2LastNbboStocksTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2LastNbboStocksTickerQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.last
          .nbbo(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2LastTradeOptionsTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.last.trade>[0]>,
) {
  return ['v2', '/v2/last/trade/{optionsTicker}', toValue(params)] as const
}

export function getV2LastTradeOptionsTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.last.trade>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.last.trade>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2LastTradeOptionsTickerQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.last
        .trade(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.last.trade>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.last.trade>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.last.trade>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2LastTradeOptionsTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2LastTradeOptionsTickerQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.last
          .trade(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2LastTradeStocksTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.last.trade>[0]>,
) {
  return ['v2', '/v2/last/trade/{stocksTicker}', toValue(params)] as const
}

export function getV2LastTradeStocksTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.last.trade>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.last.trade>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2LastTradeStocksTickerQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.last
        .trade(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.last.trade>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.last.trade>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.last.trade>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2LastTradeStocksTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2LastTradeStocksTickerQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.last
          .trade(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getV2ReferenceNewsQueryOptions(
  options?: Parameters<typeof client.v2.reference.news.get>[0],
) {
  return {
    queryKey: getV2ReferenceNewsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.reference.news.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.reference.news.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.reference.news.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ReferenceNewsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.reference.news.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2ReferenceNewsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.reference.news.get({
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

export function getV2SnapshotLocaleGlobalMarketsCryptoTickersQueryKey(
  options?: Parameters<typeof client.v2.snapshot.locale.global.markets.crypto.tickers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/snapshot/locale/global/markets/crypto/tickers', keyArgs] as const
}

export function getV2SnapshotLocaleGlobalMarketsCryptoTickersQueryOptions(
  options?: Parameters<typeof client.v2.snapshot.locale.global.markets.crypto.tickers.get>[0],
) {
  return {
    queryKey: getV2SnapshotLocaleGlobalMarketsCryptoTickersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.snapshot.locale.global.markets.crypto.tickers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SnapshotLocaleGlobalMarketsCryptoTickersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getV2SnapshotLocaleGlobalMarketsCryptoTickersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.snapshot.locale.global.markets.crypto.tickers.get({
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

export function getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerQueryKey(
  params: MaybeRefOrGetter<
    Parameters<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>[0]
  >,
) {
  return [
    'v2',
    '/v2/snapshot/locale/global/markets/crypto/tickers/{ticker}',
    toValue(params),
  ] as const
}

export function getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>[0]
  >,
  options?: Parameters<
    ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.snapshot.locale.global.markets.crypto
        .tickers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.snapshot.locale.global.markets.crypto
          .tickers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerBookQueryKey(
  params: MaybeRefOrGetter<
    Parameters<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>[0]
  >,
) {
  return [
    'v2',
    '/v2/snapshot/locale/global/markets/crypto/tickers/{ticker}/book',
    toValue(params),
  ] as const
}

export function getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerBookQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>[0]
  >,
  options?: Parameters<
    ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>['book']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerBookQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.snapshot.locale.global.markets.crypto
        .tickers(toValue(params))
        .book.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.v2.snapshot.locale.global.markets.crypto.tickers>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerBookQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2SnapshotLocaleGlobalMarketsCryptoTickersTickerBookQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.snapshot.locale.global.markets.crypto
          .tickers(toValue(params))
          .book.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2SnapshotLocaleGlobalMarketsCryptoDirectionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.snapshot.locale.global.markets.crypto>[0]>,
) {
  return ['v2', '/v2/snapshot/locale/global/markets/crypto/{direction}', toValue(params)] as const
}

export function getV2SnapshotLocaleGlobalMarketsCryptoDirectionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.snapshot.locale.global.markets.crypto>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV2SnapshotLocaleGlobalMarketsCryptoDirectionQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.snapshot.locale.global.markets
        .crypto(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.snapshot.locale.global.markets.crypto>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.crypto>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SnapshotLocaleGlobalMarketsCryptoDirectionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2SnapshotLocaleGlobalMarketsCryptoDirectionQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.snapshot.locale.global.markets
          .crypto(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getV2SnapshotLocaleGlobalMarketsForexTickersQueryOptions(
  options?: Parameters<typeof client.v2.snapshot.locale.global.markets.forex.tickers.get>[0],
) {
  return {
    queryKey: getV2SnapshotLocaleGlobalMarketsForexTickersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.snapshot.locale.global.markets.forex.tickers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex.tickers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex.tickers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SnapshotLocaleGlobalMarketsForexTickersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getV2SnapshotLocaleGlobalMarketsForexTickersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.snapshot.locale.global.markets.forex.tickers.get({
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

export function getV2SnapshotLocaleGlobalMarketsForexTickersTickerQueryKey(
  params: MaybeRefOrGetter<
    Parameters<typeof client.v2.snapshot.locale.global.markets.forex.tickers>[0]
  >,
) {
  return [
    'v2',
    '/v2/snapshot/locale/global/markets/forex/tickers/{ticker}',
    toValue(params),
  ] as const
}

export function getV2SnapshotLocaleGlobalMarketsForexTickersTickerQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.v2.snapshot.locale.global.markets.forex.tickers>[0]
  >,
  options?: Parameters<
    ReturnType<typeof client.v2.snapshot.locale.global.markets.forex.tickers>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV2SnapshotLocaleGlobalMarketsForexTickersTickerQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.snapshot.locale.global.markets.forex
        .tickers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.v2.snapshot.locale.global.markets.forex.tickers>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v2.snapshot.locale.global.markets.forex.tickers>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SnapshotLocaleGlobalMarketsForexTickersTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2SnapshotLocaleGlobalMarketsForexTickersTickerQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.snapshot.locale.global.markets.forex
          .tickers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2SnapshotLocaleGlobalMarketsForexDirectionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.snapshot.locale.global.markets.forex>[0]>,
) {
  return ['v2', '/v2/snapshot/locale/global/markets/forex/{direction}', toValue(params)] as const
}

export function getV2SnapshotLocaleGlobalMarketsForexDirectionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.snapshot.locale.global.markets.forex>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2SnapshotLocaleGlobalMarketsForexDirectionQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.snapshot.locale.global.markets
        .forex(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.snapshot.locale.global.markets.forex>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.snapshot.locale.global.markets.forex>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SnapshotLocaleGlobalMarketsForexDirectionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2SnapshotLocaleGlobalMarketsForexDirectionQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.snapshot.locale.global.markets
          .forex(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getV2SnapshotLocaleUsMarketsStocksTickersQueryOptions(
  options?: Parameters<typeof client.v2.snapshot.locale.us.markets.stocks.tickers.get>[0],
) {
  return {
    queryKey: getV2SnapshotLocaleUsMarketsStocksTickersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.snapshot.locale.us.markets.stocks.tickers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks.tickers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks.tickers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SnapshotLocaleUsMarketsStocksTickersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getV2SnapshotLocaleUsMarketsStocksTickersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.snapshot.locale.us.markets.stocks.tickers.get({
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

export function getV2SnapshotLocaleUsMarketsStocksTickersStocksTickerQueryKey(
  params: MaybeRefOrGetter<
    Parameters<typeof client.v2.snapshot.locale.us.markets.stocks.tickers>[0]
  >,
) {
  return [
    'v2',
    '/v2/snapshot/locale/us/markets/stocks/tickers/{stocksTicker}',
    toValue(params),
  ] as const
}

export function getV2SnapshotLocaleUsMarketsStocksTickersStocksTickerQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.v2.snapshot.locale.us.markets.stocks.tickers>[0]
  >,
  options?: Parameters<
    ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks.tickers>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV2SnapshotLocaleUsMarketsStocksTickersStocksTickerQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.snapshot.locale.us.markets.stocks
        .tickers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.v2.snapshot.locale.us.markets.stocks.tickers>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks.tickers>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SnapshotLocaleUsMarketsStocksTickersStocksTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2SnapshotLocaleUsMarketsStocksTickersStocksTickerQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.snapshot.locale.us.markets.stocks
          .tickers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2SnapshotLocaleUsMarketsStocksDirectionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.snapshot.locale.us.markets.stocks>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/snapshot/locale/us/markets/stocks/{direction}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2SnapshotLocaleUsMarketsStocksDirectionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.snapshot.locale.us.markets.stocks>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2SnapshotLocaleUsMarketsStocksDirectionQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.snapshot.locale.us.markets
        .stocks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.snapshot.locale.us.markets.stocks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.snapshot.locale.us.markets.stocks>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SnapshotLocaleUsMarketsStocksDirectionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2SnapshotLocaleUsMarketsStocksDirectionQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.snapshot.locale.us.markets
          .stocks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2TicksStocksNbboTickerDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.ticks.stocks.nbbo>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.ticks.stocks.nbbo>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.ticks.stocks.nbbo>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/ticks/stocks/nbbo/{ticker}/{date}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2TicksStocksNbboTickerDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.ticks.stocks.nbbo>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.ticks.stocks.nbbo>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.ticks.stocks.nbbo>>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2TicksStocksNbboTickerDateQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.ticks.stocks
        .nbbo(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.ticks.stocks.nbbo>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.ticks.stocks.nbbo>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.ticks.stocks.nbbo>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.ticks.stocks.nbbo>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2TicksStocksNbboTickerDateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2TicksStocksNbboTickerDateQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.ticks.stocks
          .nbbo(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2TicksStocksTradesTickerDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.ticks.stocks.trades>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.ticks.stocks.trades>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.ticks.stocks.trades>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/ticks/stocks/trades/{ticker}/{date}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2TicksStocksTradesTickerDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.ticks.stocks.trades>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.ticks.stocks.trades>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.ticks.stocks.trades>>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2TicksStocksTradesTickerDateQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.ticks.stocks
        .trades(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.ticks.stocks.trades>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.ticks.stocks.trades>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.ticks.stocks.trades>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.ticks.stocks.trades>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2TicksStocksTradesTickerDateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2TicksStocksTradesTickerDateQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.ticks.stocks
          .trades(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3QuotesFxTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.quotes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/quotes/{fxTicker}', toValue(params), keyArgs] as const
}

export function getV3QuotesFxTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.quotes>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3QuotesFxTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .quotes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3QuotesFxTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.quotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3QuotesFxTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV3QuotesFxTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .quotes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3QuotesOptionsTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.quotes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/quotes/{optionsTicker}', toValue(params), keyArgs] as const
}

export function getV3QuotesOptionsTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.quotes>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3QuotesOptionsTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .quotes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3QuotesOptionsTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.quotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3QuotesOptionsTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV3QuotesOptionsTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .quotes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3QuotesStockTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.quotes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/quotes/{stockTicker}', toValue(params), keyArgs] as const
}

export function getV3QuotesStockTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.quotes>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.quotes>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3QuotesStockTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .quotes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3QuotesStockTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.quotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.quotes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3QuotesStockTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV3QuotesStockTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .quotes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getV3ReferenceConditionsQueryOptions(
  options?: Parameters<typeof client.v3.reference.conditions.get>[0],
) {
  return {
    queryKey: getV3ReferenceConditionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.reference.conditions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v3.reference.conditions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v3.reference.conditions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ReferenceConditionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.reference.conditions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3ReferenceConditionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.reference.conditions.get({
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

export function getV3ReferenceDividendsQueryKey(
  options?: Parameters<typeof client.v3.reference.dividends.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/reference/dividends', keyArgs] as const
}

export function getV3ReferenceDividendsQueryOptions(
  options?: Parameters<typeof client.v3.reference.dividends.get>[0],
) {
  return {
    queryKey: getV3ReferenceDividendsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.reference.dividends.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v3.reference.dividends.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v3.reference.dividends.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ReferenceDividendsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.reference.dividends.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3ReferenceDividendsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.reference.dividends.get({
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

export function getV3ReferenceExchangesQueryKey(
  options?: Parameters<typeof client.v3.reference.exchanges.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/reference/exchanges', keyArgs] as const
}

export function getV3ReferenceExchangesQueryOptions(
  options?: Parameters<typeof client.v3.reference.exchanges.get>[0],
) {
  return {
    queryKey: getV3ReferenceExchangesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.reference.exchanges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v3.reference.exchanges.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v3.reference.exchanges.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ReferenceExchangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.reference.exchanges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3ReferenceExchangesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.reference.exchanges.get({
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

export function getV3ReferenceOptionsContractsQueryKey(
  options?: Parameters<typeof client.v3.reference.options.contracts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/reference/options/contracts', keyArgs] as const
}

export function getV3ReferenceOptionsContractsQueryOptions(
  options?: Parameters<typeof client.v3.reference.options.contracts.get>[0],
) {
  return {
    queryKey: getV3ReferenceOptionsContractsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.reference.options.contracts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v3.reference.options.contracts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v3.reference.options.contracts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ReferenceOptionsContractsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getV3ReferenceOptionsContractsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.reference.options.contracts.get({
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

export function getV3ReferenceOptionsContractsOptionsTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.reference.options.contracts>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.reference.options.contracts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/reference/options/contracts/{options_ticker}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV3ReferenceOptionsContractsOptionsTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.reference.options.contracts>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.reference.options.contracts>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3ReferenceOptionsContractsOptionsTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.reference.options
        .contracts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.reference.options.contracts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.reference.options.contracts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.reference.options.contracts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ReferenceOptionsContractsOptionsTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV3ReferenceOptionsContractsOptionsTickerQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.reference.options
          .contracts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getV3ReferenceSplitsQueryOptions(
  options?: Parameters<typeof client.v3.reference.splits.get>[0],
) {
  return {
    queryKey: getV3ReferenceSplitsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.reference.splits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v3.reference.splits.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v3.reference.splits.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ReferenceSplitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.reference.splits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3ReferenceSplitsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.reference.splits.get({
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

export function getV3ReferenceTickersQueryKey(
  options?: Parameters<typeof client.v3.reference.tickers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/reference/tickers', keyArgs] as const
}

export function getV3ReferenceTickersQueryOptions(
  options?: Parameters<typeof client.v3.reference.tickers.get>[0],
) {
  return {
    queryKey: getV3ReferenceTickersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.reference.tickers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v3.reference.tickers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v3.reference.tickers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ReferenceTickersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.reference.tickers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3ReferenceTickersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.reference.tickers.get({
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

export function getV3ReferenceTickersTypesQueryKey(
  options?: Parameters<typeof client.v3.reference.tickers.types.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/reference/tickers/types', keyArgs] as const
}

export function getV3ReferenceTickersTypesQueryOptions(
  options?: Parameters<typeof client.v3.reference.tickers.types.get>[0],
) {
  return {
    queryKey: getV3ReferenceTickersTypesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.reference.tickers.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v3.reference.tickers.types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v3.reference.tickers.types.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ReferenceTickersTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.reference.tickers.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3ReferenceTickersTypesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.reference.tickers.types.get({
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

export function getV3ReferenceTickersTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.reference.tickers>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.reference.tickers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/reference/tickers/{ticker}', toValue(params), keyArgs] as const
}

export function getV3ReferenceTickersTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.reference.tickers>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.reference.tickers>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3ReferenceTickersTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.reference
        .tickers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.reference.tickers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.reference.tickers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.reference.tickers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3ReferenceTickersTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV3ReferenceTickersTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.reference
          .tickers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3SnapshotQueryKey(options?: Parameters<typeof client.v3.snapshot.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/snapshot', keyArgs] as const
}

export function getV3SnapshotQueryOptions(options?: Parameters<typeof client.v3.snapshot.get>[0]) {
  return {
    queryKey: getV3SnapshotQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.snapshot.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3Snapshot<
  TData = Extract<Awaited<ReturnType<typeof client.v3.snapshot.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.snapshot.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v3.snapshot.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v3.snapshot.get>>, { error: null }>['data'],
          ReturnType<typeof getV3SnapshotQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.snapshot.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3SnapshotQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.snapshot.get({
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

export function getV3SnapshotIndicesQueryKey(
  options?: Parameters<typeof client.v3.snapshot.indices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/snapshot/indices', keyArgs] as const
}

export function getV3SnapshotIndicesQueryOptions(
  options?: Parameters<typeof client.v3.snapshot.indices.get>[0],
) {
  return {
    queryKey: getV3SnapshotIndicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.snapshot.indices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v3.snapshot.indices.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v3.snapshot.indices.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3SnapshotIndicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.snapshot.indices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3SnapshotIndicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.snapshot.indices.get({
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

export function getV3SnapshotOptionsUnderlyingAssetQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.snapshot.options>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.snapshot.options>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/snapshot/options/{underlyingAsset}', toValue(params), keyArgs] as const
}

export function getV3SnapshotOptionsUnderlyingAssetQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.snapshot.options>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.snapshot.options>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3SnapshotOptionsUnderlyingAssetQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.snapshot
        .options(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.snapshot.options>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.snapshot.options>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.snapshot.options>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3SnapshotOptionsUnderlyingAssetQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV3SnapshotOptionsUnderlyingAssetQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.snapshot
          .options(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3SnapshotOptionsUnderlyingAssetOptionContractQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.snapshot.options>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.snapshot.options>>[0]>,
) {
  return [
    'v3',
    '/v3/snapshot/options/{underlyingAsset}/{optionContract}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV3SnapshotOptionsUnderlyingAssetOptionContractQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.snapshot.options>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.snapshot.options>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.snapshot.options>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV3SnapshotOptionsUnderlyingAssetOptionContractQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.snapshot
        .options(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.snapshot.options>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.snapshot.options>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.snapshot.options>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.snapshot.options>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3SnapshotOptionsUnderlyingAssetOptionContractQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV3SnapshotOptionsUnderlyingAssetOptionContractQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.snapshot
          .options(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3TradesCryptoTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.trades>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.trades>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/trades/{cryptoTicker}', toValue(params), keyArgs] as const
}

export function getV3TradesCryptoTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.trades>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.trades>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3TradesCryptoTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .trades(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3TradesCryptoTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.trades>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3TradesCryptoTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV3TradesCryptoTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .trades(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3TradesOptionsTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.trades>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.trades>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/trades/{optionsTicker}', toValue(params), keyArgs] as const
}

export function getV3TradesOptionsTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.trades>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.trades>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3TradesOptionsTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .trades(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3TradesOptionsTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.trades>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3TradesOptionsTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV3TradesOptionsTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .trades(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3TradesStockTickerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.trades>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.trades>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/trades/{stockTicker}', toValue(params), keyArgs] as const
}

export function getV3TradesStockTickerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.trades>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.trades>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3TradesStockTickerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .trades(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3TradesStockTicker<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.trades>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.trades>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3TradesStockTickerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV3TradesStockTickerQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .trades(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getVXReferenceIposQueryOptions(
  options?: Parameters<typeof client.vX.reference.ipos.get>[0],
) {
  return {
    queryKey: getVXReferenceIposQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.vX.reference.ipos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.vX.reference.ipos.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.vX.reference.ipos.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVXReferenceIposQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.vX.reference.ipos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVXReferenceIposQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.vX.reference.ipos.get({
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

export function getVXReferenceTickersIdEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.vX.reference.tickers>[0]>,
  options?: Parameters<ReturnType<typeof client.vX.reference.tickers>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vX', '/vX/reference/tickers/{id}/events', toValue(params), keyArgs] as const
}

export function getVXReferenceTickersIdEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vX.reference.tickers>[0]>,
  options?: Parameters<ReturnType<typeof client.vX.reference.tickers>['events']['get']>[0],
) {
  return {
    queryKey: computed(() => getVXReferenceTickersIdEventsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.vX.reference
        .tickers(toValue(params))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.vX.reference.tickers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vX.reference.tickers>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vX.reference.tickers>['events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVXReferenceTickersIdEventsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getVXReferenceTickersIdEventsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.vX.reference
          .tickers(toValue(params))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
