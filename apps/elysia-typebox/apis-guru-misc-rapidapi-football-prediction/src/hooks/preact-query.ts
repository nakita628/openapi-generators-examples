import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiV2ListFederationsQueryKey() {
  return ['api', '/api/v2/list-federations'] as const
}

export function getApiV2ListFederationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['list-federations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['list-federations']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['list-federations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['list-federations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ListFederationsQueryKey>
  >({
    queryKey: getApiV2ListFederationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['list-federations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ListFederations<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['list-federations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['list-federations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['list-federations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ListFederationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['list-federations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2ListFederationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2ListFederations<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['list-federations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['list-federations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['list-federations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ListFederationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['list-federations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2ListFederationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2ListMarketsQueryKey() {
  return ['api', '/api/v2/list-markets'] as const
}

export function getApiV2ListMarketsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['list-markets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['list-markets']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['list-markets']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['list-markets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ListMarketsQueryKey>
  >({
    queryKey: getApiV2ListMarketsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['list-markets'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ListMarkets<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['list-markets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['list-markets']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['list-markets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ListMarketsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['list-markets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2ListMarketsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2ListMarkets<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['list-markets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['list-markets']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['list-markets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ListMarketsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['list-markets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2ListMarketsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2PerformanceStatsQueryKey() {
  return ['api', '/api/v2/performance-stats'] as const
}

export function getApiV2PerformanceStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['performance-stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['performance-stats']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['performance-stats']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['performance-stats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PerformanceStatsQueryKey>
  >({
    queryKey: getApiV2PerformanceStatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['performance-stats'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PerformanceStats<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['performance-stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['performance-stats']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['performance-stats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PerformanceStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['performance-stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2PerformanceStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2PerformanceStats<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['performance-stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['performance-stats']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['performance-stats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PerformanceStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['performance-stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2PerformanceStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2PredictionsQueryKey() {
  return ['api', '/api/v2/predictions'] as const
}

export function getApiV2PredictionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.predictions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.predictions.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.predictions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.predictions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PredictionsQueryKey>
  >({
    queryKey: getApiV2PredictionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.predictions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Predictions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.predictions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.predictions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.predictions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PredictionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.predictions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2PredictionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Predictions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.predictions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.predictions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.predictions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PredictionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.predictions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2PredictionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2PredictionsIdQueryKey(
  params: Parameters<typeof client.api.v2.predictions>[0],
) {
  return ['api', '/api/v2/predictions/{id}', params] as const
}

export function getApiV2PredictionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.predictions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.predictions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.predictions>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.predictions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.predictions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PredictionsIdQueryKey>
  >({
    queryKey: getApiV2PredictionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .predictions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PredictionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.predictions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.predictions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.predictions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.predictions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PredictionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.predictions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2PredictionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2PredictionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.predictions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.predictions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.predictions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.predictions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PredictionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.predictions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2PredictionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
