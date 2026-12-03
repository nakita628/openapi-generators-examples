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

export function getApiKey() {
  return ['api'] as const
}

export function getApiV2NodesQueryKey(options?: Parameters<typeof client.api.v2.nodes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/nodes', keyArgs] as const
}

export function getApiV2NodesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.nodes.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.nodes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.nodes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2NodesQueryKey>
  >({
    queryKey: getApiV2NodesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Nodes<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.nodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2NodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2NodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Nodes<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.nodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2NodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2NodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3NodesQueryKey(options?: Parameters<typeof client.api.v3.nodes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/nodes', keyArgs] as const
}

export function getApiV3NodesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.nodes.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.nodes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.nodes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3NodesQueryKey>
  >({
    queryKey: getApiV3NodesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Nodes<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.nodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3NodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3NodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Nodes<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.nodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3NodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3NodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2ContextsQueryKey(
  options?: Parameters<typeof client.api.v2.contexts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/contexts', keyArgs] as const
}

export function getApiV2ContextsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.contexts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.contexts.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.contexts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.contexts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ContextsQueryKey>
  >({
    queryKey: getApiV2ContextsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.contexts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Contexts<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.contexts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.contexts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.contexts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContextsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.contexts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2ContextsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Contexts<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.contexts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.contexts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.contexts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContextsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.contexts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2ContextsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3ContextsQueryKey(
  options?: Parameters<typeof client.api.v3.contexts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/contexts', keyArgs] as const
}

export function getApiV3ContextsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.contexts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.contexts.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.contexts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.contexts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ContextsQueryKey>
  >({
    queryKey: getApiV3ContextsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.contexts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Contexts<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.contexts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.contexts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.contexts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ContextsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.contexts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3ContextsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Contexts<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.contexts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.contexts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.contexts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ContextsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.contexts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3ContextsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2QQueryKey(options: Parameters<typeof client.api.v2.q.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/q', keyArgs] as const
}

export function getApiV2QQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.q.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.q.get>>['error'], null>,
>(options: Parameters<typeof client.api.v2.q.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.q.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2QQueryKey>
  >({
    queryKey: getApiV2QQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.q.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Q<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.q.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.q.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.q.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2QQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.q.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV2QQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Q<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.q.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.q.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.q.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2QQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.q.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV2QQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3QQueryKey(options: Parameters<typeof client.api.v3.q.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/q', keyArgs] as const
}

export function getApiV3QQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.q.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.q.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.q.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.q.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3QQueryKey>
  >({
    queryKey: getApiV3QQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.q.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Q<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.q.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.q.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.q.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3QQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.q.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3QQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Q<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.q.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.q.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.q.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3QQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.q.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3QQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1InfoQueryKey() {
  return ['api', '/api/v1/info'] as const
}

export function getApiV1InfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.info.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1InfoQueryKey>
  >({
    queryKey: getApiV1InfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Info<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1InfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1InfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Info<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1InfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1InfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1ChartsQueryKey() {
  return ['api', '/api/v1/charts'] as const
}

export function getApiV1ChartsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.charts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.charts.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.charts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.charts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChartsQueryKey>
  >({
    queryKey: getApiV1ChartsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.charts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Charts<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.charts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.charts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.charts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ChartsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.charts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ChartsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Charts<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.charts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.charts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.charts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ChartsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.charts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ChartsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1ChartQueryKey(options?: Parameters<typeof client.api.v1.chart.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chart', keyArgs] as const
}

export function getApiV1ChartQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.chart.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.chart.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.chart.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChartQueryKey>
  >({
    queryKey: getApiV1ChartQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.chart.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Chart<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.chart.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.chart.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ChartQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.chart.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ChartQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Chart<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.chart.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.chart.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ChartQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.chart.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ChartQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1ContextsQueryKey(
  options?: Parameters<typeof client.api.v1.contexts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/contexts', keyArgs] as const
}

export function getApiV1ContextsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.contexts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.contexts.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.contexts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.contexts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ContextsQueryKey>
  >({
    queryKey: getApiV1ContextsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.contexts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Contexts<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.contexts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.contexts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.contexts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ContextsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.contexts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ContextsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Contexts<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.contexts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.contexts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.contexts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ContextsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.contexts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ContextsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1ContextQueryKey(options?: Parameters<typeof client.api.v1.context.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/context', keyArgs] as const
}

export function getApiV1ContextQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.context.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.context.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.context.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.context.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ContextQueryKey>
  >({
    queryKey: getApiV1ContextQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.context.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Context<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.context.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.context.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.context.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ContextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.context.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ContextQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Context<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.context.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.context.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.context.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ContextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.context.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ContextQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3ContextQueryKey(options: Parameters<typeof client.api.v3.context.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/context', keyArgs] as const
}

export function getApiV3ContextQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.context.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.context.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.context.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.context.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ContextQueryKey>
  >({
    queryKey: getApiV3ContextQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.context.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Context<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.context.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.context.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.context.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ContextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.context.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3ContextQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Context<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.context.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.context.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.context.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ContextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.context.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3ContextQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1ConfigQueryKey(options?: Parameters<typeof client.api.v1.config.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/config', keyArgs] as const
}

export function getApiV1ConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ConfigQueryKey>
  >({
    queryKey: getApiV1ConfigQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Config<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Config<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1ConfigMutationKey() {
  return ['api', '/api/v1/config', 'POST'] as const
}

export function getPostApiV1ConfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.config.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.config.post>[0]
      options?: Parameters<typeof client.api.v1.config.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Config<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.config.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v1.config.post>[0]
          options?: Parameters<typeof client.api.v1.config.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ConfigMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2DataQueryKey(options?: Parameters<typeof client.api.v2.data.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/data', keyArgs] as const
}

export function getApiV2DataQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.data.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.data.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.data.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.data.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DataQueryKey>
  >({
    queryKey: getApiV2DataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.data.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Data<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.data.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.data.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.data.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.data.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2DataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Data<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.data.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.data.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.data.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.data.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2DataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3DataQueryKey(options?: Parameters<typeof client.api.v3.data.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/data', keyArgs] as const
}

export function getApiV3DataQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.data.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.data.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.data.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.data.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3DataQueryKey>
  >({
    queryKey: getApiV3DataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.data.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Data<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.data.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.data.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.data.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3DataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.data.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3DataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Data<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.data.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.data.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.data.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3DataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.data.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3DataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1DataQueryKey(options?: Parameters<typeof client.api.v1.data.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/data', keyArgs] as const
}

export function getApiV1DataQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.data.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.data.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.data.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.data.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DataQueryKey>
  >({
    queryKey: getApiV1DataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.data.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Data<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.data.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.data.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.data.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1DataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.data.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1DataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Data<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.data.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.data.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.data.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1DataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.data.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1DataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1AllmetricsQueryKey(
  options: Parameters<typeof client.api.v1.allmetrics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/allmetrics', keyArgs] as const
}

export function getApiV1AllmetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.allmetrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.allmetrics.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.allmetrics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.allmetrics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AllmetricsQueryKey>
  >({
    queryKey: getApiV1AllmetricsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.allmetrics.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Allmetrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.allmetrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.allmetrics.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.allmetrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AllmetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.allmetrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1AllmetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Allmetrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.allmetrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.allmetrics.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.allmetrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AllmetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.allmetrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1AllmetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1BadgeSvgQueryKey(
  options?: Parameters<(typeof client.api.v1)['badge.svg']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/badge.svg', keyArgs] as const
}

export function getApiV1BadgeSvgQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['badge.svg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['badge.svg']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.api.v1)['badge.svg']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['badge.svg']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BadgeSvgQueryKey>
  >({
    queryKey: getApiV1BadgeSvgQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['badge.svg'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BadgeSvg<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['badge.svg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['badge.svg']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['badge.svg']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BadgeSvgQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['badge.svg']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1BadgeSvgQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1BadgeSvg<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['badge.svg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['badge.svg']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['badge.svg']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BadgeSvgQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['badge.svg']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1BadgeSvgQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3BadgeSvgQueryKey(
  options?: Parameters<(typeof client.api.v3)['badge.svg']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/badge.svg', keyArgs] as const
}

export function getApiV3BadgeSvgQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v3)['badge.svg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v3)['badge.svg']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.api.v3)['badge.svg']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v3)['badge.svg']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3BadgeSvgQueryKey>
  >({
    queryKey: getApiV3BadgeSvgQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3['badge.svg'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3BadgeSvg<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v3)['badge.svg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v3)['badge.svg']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v3)['badge.svg']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3BadgeSvgQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v3)['badge.svg']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3BadgeSvgQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3BadgeSvg<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v3)['badge.svg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v3)['badge.svg']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v3)['badge.svg']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3BadgeSvgQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v3)['badge.svg']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3BadgeSvgQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3AllmetricsQueryKey(
  options: Parameters<typeof client.api.v3.allmetrics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/allmetrics', keyArgs] as const
}

export function getApiV3AllmetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.allmetrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.allmetrics.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.allmetrics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.allmetrics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3AllmetricsQueryKey>
  >({
    queryKey: getApiV3AllmetricsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.allmetrics.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Allmetrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.allmetrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.allmetrics.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.allmetrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AllmetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.allmetrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3AllmetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Allmetrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.allmetrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.allmetrics.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.allmetrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AllmetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.allmetrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3AllmetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3AlertsQueryKey(options?: Parameters<typeof client.api.v3.alerts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/alerts', keyArgs] as const
}

export function getApiV3AlertsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.alerts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.alerts.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.alerts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.alerts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3AlertsQueryKey>
  >({
    queryKey: getApiV3AlertsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.alerts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Alerts<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.alerts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.alerts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.alerts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AlertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.alerts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3AlertsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Alerts<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.alerts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.alerts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.alerts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AlertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.alerts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3AlertsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3AlertTransitionsQueryKey(
  options: Parameters<typeof client.api.v3.alert_transitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/alert_transitions', keyArgs] as const
}

export function getApiV3AlertTransitionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.alert_transitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.alert_transitions.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.alert_transitions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.alert_transitions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3AlertTransitionsQueryKey>
  >({
    queryKey: getApiV3AlertTransitionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.alert_transitions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3AlertTransitions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.alert_transitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.alert_transitions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.alert_transitions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AlertTransitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.alert_transitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3AlertTransitionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3AlertTransitions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.alert_transitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.alert_transitions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.alert_transitions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AlertTransitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.alert_transitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3AlertTransitionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3AlertConfigQueryKey(
  options: Parameters<typeof client.api.v3.alert_config.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/alert_config', keyArgs] as const
}

export function getApiV3AlertConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.alert_config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.alert_config.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.alert_config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.alert_config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3AlertConfigQueryKey>
  >({
    queryKey: getApiV3AlertConfigQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.alert_config.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3AlertConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.alert_config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.alert_config.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.alert_config.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AlertConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.alert_config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3AlertConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3AlertConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.alert_config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.alert_config.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.alert_config.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3AlertConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.alert_config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3AlertConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3VariableQueryKey(
  options: Parameters<typeof client.api.v3.variable.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/variable', keyArgs] as const
}

export function getApiV3VariableQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.variable.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.variable.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.variable.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.variable.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3VariableQueryKey>
  >({
    queryKey: getApiV3VariableQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.variable.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Variable<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.variable.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.variable.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.variable.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3VariableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.variable.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3VariableQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Variable<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.variable.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.variable.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.variable.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3VariableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.variable.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3VariableQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3InfoQueryKey(options?: Parameters<typeof client.api.v3.info.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/info', keyArgs] as const
}

export function getApiV3InfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.info.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3InfoQueryKey>
  >({
    queryKey: getApiV3InfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Info<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3InfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3InfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Info<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3InfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3InfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3NodeInstancesQueryKey(
  options?: Parameters<typeof client.api.v3.node_instances.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/node_instances', keyArgs] as const
}

export function getApiV3NodeInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.node_instances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.node_instances.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.node_instances.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.node_instances.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3NodeInstancesQueryKey>
  >({
    queryKey: getApiV3NodeInstancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.node_instances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3NodeInstances<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.node_instances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.node_instances.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.node_instances.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3NodeInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.node_instances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3NodeInstancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3NodeInstances<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.node_instances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.node_instances.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.node_instances.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3NodeInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.node_instances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3NodeInstancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3StreamPathQueryKey(
  options?: Parameters<typeof client.api.v3.stream_path.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/stream_path', keyArgs] as const
}

export function getApiV3StreamPathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.stream_path.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.stream_path.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.stream_path.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.stream_path.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3StreamPathQueryKey>
  >({
    queryKey: getApiV3StreamPathQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.stream_path.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3StreamPath<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.stream_path.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.stream_path.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.stream_path.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3StreamPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.stream_path.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3StreamPathQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3StreamPath<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.stream_path.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.stream_path.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.stream_path.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3StreamPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.stream_path.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3StreamPathQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3VersionsQueryKey(
  options?: Parameters<typeof client.api.v3.versions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/versions', keyArgs] as const
}

export function getApiV3VersionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.versions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.versions.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.versions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.versions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3VersionsQueryKey>
  >({
    queryKey: getApiV3VersionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.versions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Versions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.versions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.versions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.versions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3VersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.versions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3VersionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Versions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.versions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.versions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.versions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3VersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.versions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3VersionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3ProgressQueryKey(
  options: Parameters<typeof client.api.v3.progress.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/progress', keyArgs] as const
}

export function getApiV3ProgressQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.progress.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.progress.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.progress.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.progress.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ProgressQueryKey>
  >({
    queryKey: getApiV3ProgressQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.progress.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Progress<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.progress.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.progress.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.progress.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.progress.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3ProgressQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Progress<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.progress.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.progress.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.progress.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.progress.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3ProgressQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3FunctionQueryKey(
  options: Parameters<typeof client.api.v3.function.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/function', keyArgs] as const
}

export function getApiV3FunctionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.function.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.function.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.function.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.function.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3FunctionQueryKey>
  >({
    queryKey: getApiV3FunctionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.function.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Function<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.function.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.function.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.function.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3FunctionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.function.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3FunctionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Function<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.function.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.function.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.function.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3FunctionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.function.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3FunctionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3FunctionMutationKey() {
  return ['api', '/api/v3/function', 'POST'] as const
}

export function getPostApiV3FunctionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.function.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.function.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.function.post>[0]
      options: Parameters<typeof client.api.v3.function.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3FunctionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.function.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Function<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.function.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.function.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.function.post>[0]
          options: Parameters<typeof client.api.v3.function.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3FunctionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3FunctionsQueryKey(
  options?: Parameters<typeof client.api.v3.functions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/functions', keyArgs] as const
}

export function getApiV3FunctionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.functions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.functions.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.functions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.functions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3FunctionsQueryKey>
  >({
    queryKey: getApiV3FunctionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.functions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Functions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.functions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.functions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.functions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3FunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.functions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3FunctionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Functions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.functions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.functions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.functions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3FunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.functions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3FunctionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3ConfigQueryKey(options?: Parameters<typeof client.api.v3.config.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/config', keyArgs] as const
}

export function getApiV3ConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ConfigQueryKey>
  >({
    queryKey: getApiV3ConfigQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Config<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3ConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Config<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3ConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3ConfigMutationKey() {
  return ['api', '/api/v3/config', 'POST'] as const
}

export function getPostApiV3ConfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.config.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.config.post>[0]
      options?: Parameters<typeof client.api.v3.config.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3ConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3Config<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.config.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.config.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.config.post>[0]
          options?: Parameters<typeof client.api.v3.config.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3ConfigMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3SettingsQueryKey(
  options?: Parameters<typeof client.api.v3.settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/settings', keyArgs] as const
}

export function getApiV3SettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.settings.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3SettingsQueryKey>
  >({
    queryKey: getApiV3SettingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Settings<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3SettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3SettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Settings<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3SettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3SettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV3SettingsMutationKey() {
  return ['api', '/api/v3/settings', 'PUT'] as const
}

export function getPutApiV3SettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.settings.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.settings.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.settings.put>[0]
      options?: Parameters<typeof client.api.v3.settings.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3SettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3Settings<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.settings.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.settings.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.settings.put>[0]
          options?: Parameters<typeof client.api.v3.settings.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV3SettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3StreamInfoQueryKey(
  options?: Parameters<typeof client.api.v3.stream_info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/stream_info', keyArgs] as const
}

export function getApiV3StreamInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.stream_info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.stream_info.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.stream_info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.stream_info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3StreamInfoQueryKey>
  >({
    queryKey: getApiV3StreamInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.stream_info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3StreamInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.stream_info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.stream_info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.stream_info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3StreamInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.stream_info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3StreamInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3StreamInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.stream_info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.stream_info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.stream_info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3StreamInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.stream_info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3StreamInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV3RtcOfferMutationKey() {
  return ['api', '/api/v3/rtc_offer', 'POST'] as const
}

export function getPostApiV3RtcOfferMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.rtc_offer.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.rtc_offer.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v3.rtc_offer.post>[0]
      options?: Parameters<typeof client.api.v3.rtc_offer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3RtcOfferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3.rtc_offer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3RtcOffer<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.rtc_offer.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.rtc_offer.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v3.rtc_offer.post>[0]
          options?: Parameters<typeof client.api.v3.rtc_offer.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV3RtcOfferMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3ClaimQueryKey(options?: Parameters<typeof client.api.v3.claim.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/claim', keyArgs] as const
}

export function getApiV3ClaimQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.claim.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.claim.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.claim.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.claim.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3ClaimQueryKey>
  >({
    queryKey: getApiV3ClaimQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.claim.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Claim<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.claim.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.claim.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.claim.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ClaimQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.claim.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3ClaimQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Claim<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.claim.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.claim.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.claim.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3ClaimQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.claim.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3ClaimQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3BearerProtectionQueryKey(
  options: Parameters<typeof client.api.v3.bearer_protection.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/bearer_protection', keyArgs] as const
}

export function getApiV3BearerProtectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.bearer_protection.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.bearer_protection.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.bearer_protection.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.bearer_protection.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3BearerProtectionQueryKey>
  >({
    queryKey: getApiV3BearerProtectionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.bearer_protection.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3BearerProtection<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.bearer_protection.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.bearer_protection.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.bearer_protection.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3BearerProtectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.bearer_protection.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3BearerProtectionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3BearerProtection<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.bearer_protection.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.bearer_protection.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.bearer_protection.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3BearerProtectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.bearer_protection.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3BearerProtectionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3BearerGetTokenQueryKey(
  options: Parameters<typeof client.api.v3.bearer_get_token.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/bearer_get_token', keyArgs] as const
}

export function getApiV3BearerGetTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.bearer_get_token.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.bearer_get_token.get>>['error'], null>,
>(options: Parameters<typeof client.api.v3.bearer_get_token.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v3.bearer_get_token.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3BearerGetTokenQueryKey>
  >({
    queryKey: getApiV3BearerGetTokenQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.bearer_get_token.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3BearerGetToken<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.bearer_get_token.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.bearer_get_token.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.bearer_get_token.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3BearerGetTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.bearer_get_token.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV3BearerGetTokenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3BearerGetToken<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v3.bearer_get_token.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.bearer_get_token.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v3.bearer_get_token.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3BearerGetTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v3.bearer_get_token.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV3BearerGetTokenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3MeQueryKey() {
  return ['api', '/api/v3/me'] as const
}

export function getApiV3MeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.me.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3MeQueryKey>
  >({
    queryKey: getApiV3MeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Me<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3MeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Me<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3MeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3MeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2WeightsQueryKey(options?: Parameters<typeof client.api.v2.weights.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/weights', keyArgs] as const
}

export function getApiV2WeightsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.weights.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.weights.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.weights.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.weights.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2WeightsQueryKey>
  >({
    queryKey: getApiV2WeightsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.weights.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Weights<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.weights.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.weights.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.weights.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2WeightsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.weights.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2WeightsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Weights<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.weights.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.weights.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.weights.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2WeightsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.weights.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2WeightsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2AlertsQueryKey(options?: Parameters<typeof client.api.v2.alerts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/alerts', keyArgs] as const
}

export function getApiV2AlertsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.alerts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.alerts.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.alerts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.alerts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AlertsQueryKey>
  >({
    queryKey: getApiV2AlertsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.alerts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Alerts<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.alerts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.alerts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.alerts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AlertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.alerts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2AlertsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Alerts<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.alerts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.alerts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.alerts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AlertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.alerts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2AlertsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2AlertTransitionsQueryKey(
  options?: Parameters<typeof client.api.v2.alert_transitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/alert_transitions', keyArgs] as const
}

export function getApiV2AlertTransitionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.alert_transitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.alert_transitions.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.alert_transitions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.alert_transitions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AlertTransitionsQueryKey>
  >({
    queryKey: getApiV2AlertTransitionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.alert_transitions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AlertTransitions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.alert_transitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.alert_transitions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.alert_transitions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AlertTransitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.alert_transitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2AlertTransitionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2AlertTransitions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.alert_transitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.alert_transitions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.alert_transitions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AlertTransitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.alert_transitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2AlertTransitionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2AlertConfigQueryKey(
  options: Parameters<typeof client.api.v2.alert_config.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/alert_config', keyArgs] as const
}

export function getApiV2AlertConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.alert_config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.alert_config.get>>['error'], null>,
>(options: Parameters<typeof client.api.v2.alert_config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.alert_config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AlertConfigQueryKey>
  >({
    queryKey: getApiV2AlertConfigQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.alert_config.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AlertConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.alert_config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.alert_config.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.alert_config.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AlertConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.alert_config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV2AlertConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2AlertConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.alert_config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.alert_config.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.alert_config.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AlertConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.alert_config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV2AlertConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2InfoQueryKey(options?: Parameters<typeof client.api.v2.info.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/info', keyArgs] as const
}

export function getApiV2InfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.info.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2InfoQueryKey>
  >({
    queryKey: getApiV2InfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Info<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2InfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2InfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Info<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2InfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2InfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2NodeInstancesQueryKey(
  options?: Parameters<typeof client.api.v2.node_instances.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/node_instances', keyArgs] as const
}

export function getApiV2NodeInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.node_instances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.node_instances.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.node_instances.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.node_instances.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2NodeInstancesQueryKey>
  >({
    queryKey: getApiV2NodeInstancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.node_instances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2NodeInstances<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.node_instances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.node_instances.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.node_instances.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2NodeInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.node_instances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2NodeInstancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2NodeInstances<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.node_instances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.node_instances.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.node_instances.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2NodeInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.node_instances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2NodeInstancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2VersionsQueryKey(
  options?: Parameters<typeof client.api.v2.versions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/versions', keyArgs] as const
}

export function getApiV2VersionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.versions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.versions.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.versions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.versions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2VersionsQueryKey>
  >({
    queryKey: getApiV2VersionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.versions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Versions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.versions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.versions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.versions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2VersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.versions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2VersionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Versions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.versions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.versions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.versions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2VersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.versions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2VersionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2ProgressQueryKey(
  options: Parameters<typeof client.api.v2.progress.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/progress', keyArgs] as const
}

export function getApiV2ProgressQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.progress.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.progress.get>>['error'], null>,
>(options: Parameters<typeof client.api.v2.progress.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.progress.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ProgressQueryKey>
  >({
    queryKey: getApiV2ProgressQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.progress.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Progress<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.progress.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.progress.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.progress.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.progress.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV2ProgressQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Progress<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.progress.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.progress.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.progress.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.progress.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV2ProgressQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2FunctionsQueryKey(
  options?: Parameters<typeof client.api.v2.functions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/functions', keyArgs] as const
}

export function getApiV2FunctionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.functions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.functions.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.functions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.functions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2FunctionsQueryKey>
  >({
    queryKey: getApiV2FunctionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.functions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Functions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.functions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.functions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.functions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2FunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.functions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2FunctionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Functions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.functions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.functions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.functions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2FunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.functions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2FunctionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2RtcOfferMutationKey() {
  return ['api', '/api/v2/rtc_offer', 'POST'] as const
}

export function getPostApiV2RtcOfferMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.rtc_offer.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.rtc_offer.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.rtc_offer.post>[0]
      options?: Parameters<typeof client.api.v2.rtc_offer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2RtcOfferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.rtc_offer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2RtcOffer<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.rtc_offer.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.rtc_offer.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.rtc_offer.post>[0]
          options?: Parameters<typeof client.api.v2.rtc_offer.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2RtcOfferMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ClaimQueryKey(options?: Parameters<typeof client.api.v2.claim.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/claim', keyArgs] as const
}

export function getApiV2ClaimQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.claim.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.claim.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.claim.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.claim.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ClaimQueryKey>
  >({
    queryKey: getApiV2ClaimQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.claim.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Claim<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.claim.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.claim.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.claim.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ClaimQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.claim.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2ClaimQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Claim<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.claim.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.claim.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.claim.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ClaimQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.claim.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2ClaimQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2BearerProtectionQueryKey(
  options: Parameters<typeof client.api.v2.bearer_protection.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/bearer_protection', keyArgs] as const
}

export function getApiV2BearerProtectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.bearer_protection.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.bearer_protection.get>>['error'], null>,
>(options: Parameters<typeof client.api.v2.bearer_protection.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.bearer_protection.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2BearerProtectionQueryKey>
  >({
    queryKey: getApiV2BearerProtectionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.bearer_protection.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2BearerProtection<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.bearer_protection.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.bearer_protection.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.bearer_protection.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BearerProtectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.bearer_protection.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV2BearerProtectionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2BearerProtection<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.bearer_protection.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.bearer_protection.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.bearer_protection.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BearerProtectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.bearer_protection.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV2BearerProtectionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2BearerGetTokenQueryKey(
  options: Parameters<typeof client.api.v2.bearer_get_token.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/bearer_get_token', keyArgs] as const
}

export function getApiV2BearerGetTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.bearer_get_token.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.bearer_get_token.get>>['error'], null>,
>(options: Parameters<typeof client.api.v2.bearer_get_token.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.bearer_get_token.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2BearerGetTokenQueryKey>
  >({
    queryKey: getApiV2BearerGetTokenQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.bearer_get_token.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2BearerGetToken<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.bearer_get_token.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.bearer_get_token.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.bearer_get_token.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BearerGetTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.bearer_get_token.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV2BearerGetTokenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2BearerGetToken<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.bearer_get_token.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.bearer_get_token.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.bearer_get_token.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BearerGetTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.bearer_get_token.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV2BearerGetTokenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3WeightsQueryKey(options?: Parameters<typeof client.api.v3.weights.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/weights', keyArgs] as const
}

export function getApiV3WeightsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.weights.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.weights.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v3.weights.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v3.weights.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3WeightsQueryKey>
  >({
    queryKey: getApiV3WeightsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3.weights.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3Weights<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.weights.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.weights.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.weights.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3WeightsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.weights.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3WeightsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3Weights<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.weights.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.weights.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v3.weights.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3WeightsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.weights.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3WeightsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1WeightsQueryKey(options?: Parameters<typeof client.api.v1.weights.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/weights', keyArgs] as const
}

export function getApiV1WeightsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.weights.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.weights.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.weights.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.weights.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1WeightsQueryKey>
  >({
    queryKey: getApiV1WeightsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.weights.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Weights<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.weights.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.weights.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.weights.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1WeightsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.weights.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1WeightsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Weights<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.weights.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.weights.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.weights.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1WeightsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.weights.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1WeightsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1MetricCorrelationsQueryKey(
  options?: Parameters<typeof client.api.v1.metric_correlations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/metric_correlations', keyArgs] as const
}

export function getApiV1MetricCorrelationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.metric_correlations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.metric_correlations.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.metric_correlations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.metric_correlations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MetricCorrelationsQueryKey>
  >({
    queryKey: getApiV1MetricCorrelationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.metric_correlations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1MetricCorrelations<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.metric_correlations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.metric_correlations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.metric_correlations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MetricCorrelationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.metric_correlations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1MetricCorrelationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1MetricCorrelations<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.metric_correlations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.metric_correlations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.metric_correlations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MetricCorrelationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.metric_correlations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1MetricCorrelationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1FunctionQueryKey(
  options: Parameters<typeof client.api.v1.function.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/function', keyArgs] as const
}

export function getApiV1FunctionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.function.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.function.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.function.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.function.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1FunctionQueryKey>
  >({
    queryKey: getApiV1FunctionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.function.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Function<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.function.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.function.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.function.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1FunctionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.function.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1FunctionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Function<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.function.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.function.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.function.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1FunctionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.function.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1FunctionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1FunctionsQueryKey() {
  return ['api', '/api/v1/functions'] as const
}

export function getApiV1FunctionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.functions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.functions.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.functions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.functions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1FunctionsQueryKey>
  >({
    queryKey: getApiV1FunctionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.functions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Functions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.functions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.functions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.functions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1FunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.functions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1FunctionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Functions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.functions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.functions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.functions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1FunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.functions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1FunctionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1AlarmsQueryKey(options?: Parameters<typeof client.api.v1.alarms.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/alarms', keyArgs] as const
}

export function getApiV1AlarmsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.alarms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.alarms.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.alarms.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.alarms.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AlarmsQueryKey>
  >({
    queryKey: getApiV1AlarmsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.alarms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Alarms<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.alarms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.alarms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.alarms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AlarmsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.alarms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1AlarmsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Alarms<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.alarms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.alarms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.alarms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AlarmsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.alarms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1AlarmsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1AlarmsValuesQueryKey(
  options?: Parameters<typeof client.api.v1.alarms_values.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/alarms_values', keyArgs] as const
}

export function getApiV1AlarmsValuesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.alarms_values.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.alarms_values.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.alarms_values.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.alarms_values.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AlarmsValuesQueryKey>
  >({
    queryKey: getApiV1AlarmsValuesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.alarms_values.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AlarmsValues<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.alarms_values.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.alarms_values.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.alarms_values.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AlarmsValuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.alarms_values.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1AlarmsValuesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1AlarmsValues<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.alarms_values.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.alarms_values.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.alarms_values.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AlarmsValuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.alarms_values.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1AlarmsValuesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1AlarmLogQueryKey(
  options?: Parameters<typeof client.api.v1.alarm_log.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/alarm_log', keyArgs] as const
}

export function getApiV1AlarmLogQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.alarm_log.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.alarm_log.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.alarm_log.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.alarm_log.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AlarmLogQueryKey>
  >({
    queryKey: getApiV1AlarmLogQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.alarm_log.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AlarmLog<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.alarm_log.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.alarm_log.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.alarm_log.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AlarmLogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.alarm_log.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1AlarmLogQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1AlarmLog<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.alarm_log.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.alarm_log.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.alarm_log.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AlarmLogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.alarm_log.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1AlarmLogQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1AlarmCountQueryKey(
  options?: Parameters<typeof client.api.v1.alarm_count.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/alarm_count', keyArgs] as const
}

export function getApiV1AlarmCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.alarm_count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.alarm_count.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.alarm_count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.alarm_count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AlarmCountQueryKey>
  >({
    queryKey: getApiV1AlarmCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.alarm_count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AlarmCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.alarm_count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.alarm_count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.alarm_count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AlarmCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.alarm_count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1AlarmCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1AlarmCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.alarm_count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.alarm_count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.alarm_count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AlarmCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.alarm_count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1AlarmCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1AlarmVariablesQueryKey(
  options: Parameters<typeof client.api.v1.alarm_variables.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/alarm_variables', keyArgs] as const
}

export function getApiV1AlarmVariablesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.alarm_variables.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.alarm_variables.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.alarm_variables.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.alarm_variables.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AlarmVariablesQueryKey>
  >({
    queryKey: getApiV1AlarmVariablesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.alarm_variables.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AlarmVariables<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.alarm_variables.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.alarm_variables.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.alarm_variables.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AlarmVariablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.alarm_variables.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1AlarmVariablesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1AlarmVariables<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.alarm_variables.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.alarm_variables.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.alarm_variables.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AlarmVariablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.alarm_variables.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1AlarmVariablesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1ManageHealthQueryKey(
  options?: Parameters<typeof client.api.v1.manage.health.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/manage/health', keyArgs] as const
}

export function getApiV1ManageHealthQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.manage.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.manage.health.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.manage.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.manage.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ManageHealthQueryKey>
  >({
    queryKey: getApiV1ManageHealthQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.manage.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ManageHealth<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.manage.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.manage.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.manage.health.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ManageHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.manage.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ManageHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1ManageHealth<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.manage.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.manage.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.manage.health.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ManageHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.manage.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ManageHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1AclkQueryKey() {
  return ['api', '/api/v1/aclk'] as const
}

export function getApiV1AclkQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.aclk.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.aclk.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.aclk.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.aclk.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AclkQueryKey>
  >({
    queryKey: getApiV1AclkQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.aclk.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Aclk<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.aclk.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.aclk.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.aclk.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AclkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.aclk.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1AclkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Aclk<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.aclk.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.aclk.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.aclk.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AclkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.aclk.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1AclkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1VariableQueryKey(
  options: Parameters<typeof client.api.v1.variable.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/variable', keyArgs] as const
}

export function getApiV1VariableQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.variable.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.variable.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.variable.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.variable.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VariableQueryKey>
  >({
    queryKey: getApiV1VariableQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.variable.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Variable<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.variable.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.variable.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.variable.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VariableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.variable.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1VariableQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Variable<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.variable.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.variable.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.variable.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VariableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.variable.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1VariableQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1RegistryQueryKey(
  options: Parameters<typeof client.api.v1.registry.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/registry', keyArgs] as const
}

export function getApiV1RegistryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.registry.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.registry.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.registry.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.registry.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1RegistryQueryKey>
  >({
    queryKey: getApiV1RegistryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.registry.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Registry<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.registry.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.registry.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.registry.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1RegistryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.registry.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1RegistryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Registry<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.registry.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.registry.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.registry.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1RegistryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.registry.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1RegistryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1DbengineStatsQueryKey() {
  return ['api', '/api/v1/dbengine_stats'] as const
}

export function getApiV1DbengineStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.dbengine_stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dbengine_stats.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.dbengine_stats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.dbengine_stats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DbengineStatsQueryKey>
  >({
    queryKey: getApiV1DbengineStatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.dbengine_stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1DbengineStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.dbengine_stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dbengine_stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.dbengine_stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1DbengineStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.dbengine_stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1DbengineStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1DbengineStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.dbengine_stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dbengine_stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.dbengine_stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1DbengineStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.dbengine_stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1DbengineStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1MlInfoQueryKey() {
  return ['api', '/api/v1/ml_info'] as const
}

export function getApiV1MlInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.ml_info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.ml_info.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.ml_info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.ml_info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MlInfoQueryKey>
  >({
    queryKey: getApiV1MlInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.ml_info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1MlInfo<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.ml_info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.ml_info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.ml_info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MlInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.ml_info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1MlInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1MlInfo<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.ml_info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.ml_info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.ml_info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MlInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.ml_info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1MlInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
