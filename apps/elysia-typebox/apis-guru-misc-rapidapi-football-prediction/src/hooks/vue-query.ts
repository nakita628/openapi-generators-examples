import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiV2ListFederationsQueryKey() {
  return ['api', '/api/v2/list-federations'] as const
}

export function getApiV2ListFederationsQueryOptions(
  options?: Parameters<(typeof client.api.v2)['list-federations']['get']>[0],
) {
  return {
    queryKey: getApiV2ListFederationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['list-federations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['list-federations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['list-federations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ListFederationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['list-federations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2ListFederationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['list-federations'].get({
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

export function getApiV2ListMarketsQueryKey() {
  return ['api', '/api/v2/list-markets'] as const
}

export function getApiV2ListMarketsQueryOptions(
  options?: Parameters<(typeof client.api.v2)['list-markets']['get']>[0],
) {
  return {
    queryKey: getApiV2ListMarketsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['list-markets'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['list-markets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['list-markets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ListMarketsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['list-markets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2ListMarketsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['list-markets'].get({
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

export function getApiV2PerformanceStatsQueryKey() {
  return ['api', '/api/v2/performance-stats'] as const
}

export function getApiV2PerformanceStatsQueryOptions(
  options?: Parameters<(typeof client.api.v2)['performance-stats']['get']>[0],
) {
  return {
    queryKey: getApiV2PerformanceStatsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['performance-stats'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['performance-stats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['performance-stats']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PerformanceStatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['performance-stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2PerformanceStatsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['performance-stats'].get({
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

export function getApiV2PredictionsQueryKey() {
  return ['api', '/api/v2/predictions'] as const
}

export function getApiV2PredictionsQueryOptions(
  options?: Parameters<typeof client.api.v2.predictions.get>[0],
) {
  return {
    queryKey: getApiV2PredictionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.predictions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.predictions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.predictions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PredictionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.predictions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2PredictionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.predictions.get({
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

export function getApiV2PredictionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.predictions>[0]>,
) {
  return ['api', '/api/v2/predictions/{id}', toValue(params)] as const
}

export function getApiV2PredictionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.predictions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.predictions>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2PredictionsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .predictions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.predictions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.predictions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.predictions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PredictionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.predictions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2PredictionsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .predictions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
