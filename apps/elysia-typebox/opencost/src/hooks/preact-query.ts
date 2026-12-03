import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getAllocationKey() {
  return ['allocation'] as const
}

export function getAssetsKey() {
  return ['assets'] as const
}

export function getCloudCostKey() {
  return ['cloudCost'] as const
}

export function getInferenceCostKey() {
  return ['inferenceCost'] as const
}

export function getAllocationQueryKey(options: Parameters<typeof client.allocation.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['allocation', '/allocation', keyArgs] as const
}

export function getAllocationQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.allocation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.allocation.get>>['error'], null>,
>(options: Parameters<typeof client.allocation.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.allocation.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAllocationQueryKey>
  >({
    queryKey: getAllocationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.allocation.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAllocation<
  TData = Extract<Awaited<ReturnType<typeof client.allocation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.allocation.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.allocation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAllocationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.allocation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAllocationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAllocation<
  TData = Extract<Awaited<ReturnType<typeof client.allocation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.allocation.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.allocation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAllocationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.allocation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAllocationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAssetsQueryKey(options: Parameters<typeof client.assets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets', keyArgs] as const
}

export function getAssetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assets.get>>['error'], null>,
>(options: Parameters<typeof client.assets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsQueryKey>
  >({
    queryKey: getAssetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.assets.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAssets<
  TData = Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assets.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.assets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAssetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAssets<
  TData = Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assets.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.assets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAssetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCloudCostQueryKey(options: Parameters<typeof client.cloudCost.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cloudCost', '/cloudCost', keyArgs] as const
}

export function getCloudCostQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cloudCost.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cloudCost.get>>['error'], null>,
>(options: Parameters<typeof client.cloudCost.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cloudCost.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCloudCostQueryKey>
  >({
    queryKey: getCloudCostQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cloudCost.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCloudCost<
  TData = Extract<Awaited<ReturnType<typeof client.cloudCost.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cloudCost.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cloudCost.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCloudCostQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.cloudCost.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCloudCostQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCloudCost<
  TData = Extract<Awaited<ReturnType<typeof client.cloudCost.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cloudCost.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cloudCost.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCloudCostQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.cloudCost.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCloudCostQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInferenceCostTotalQueryKey(
  options: Parameters<typeof client.inferenceCost.total.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inferenceCost', '/inferenceCost/total', keyArgs] as const
}

export function getInferenceCostTotalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.inferenceCost.total.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inferenceCost.total.get>>['error'], null>,
>(options: Parameters<typeof client.inferenceCost.total.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.inferenceCost.total.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInferenceCostTotalQueryKey>
  >({
    queryKey: getInferenceCostTotalQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.inferenceCost.total.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInferenceCostTotal<
  TData = Extract<
    Awaited<ReturnType<typeof client.inferenceCost.total.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inferenceCost.total.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.inferenceCost.total.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInferenceCostTotalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.inferenceCost.total.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getInferenceCostTotalQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInferenceCostTotal<
  TData = Extract<
    Awaited<ReturnType<typeof client.inferenceCost.total.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inferenceCost.total.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.inferenceCost.total.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInferenceCostTotalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.inferenceCost.total.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getInferenceCostTotalQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInferenceCostTimeseriesQueryKey(
  options: Parameters<typeof client.inferenceCost.timeseries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inferenceCost', '/inferenceCost/timeseries', keyArgs] as const
}

export function getInferenceCostTimeseriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.inferenceCost.timeseries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inferenceCost.timeseries.get>>['error'], null>,
>(options: Parameters<typeof client.inferenceCost.timeseries.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.inferenceCost.timeseries.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInferenceCostTimeseriesQueryKey>
  >({
    queryKey: getInferenceCostTimeseriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.inferenceCost.timeseries.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInferenceCostTimeseries<
  TData = Extract<
    Awaited<ReturnType<typeof client.inferenceCost.timeseries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inferenceCost.timeseries.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.inferenceCost.timeseries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInferenceCostTimeseriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.inferenceCost.timeseries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getInferenceCostTimeseriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInferenceCostTimeseries<
  TData = Extract<
    Awaited<ReturnType<typeof client.inferenceCost.timeseries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inferenceCost.timeseries.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.inferenceCost.timeseries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInferenceCostTimeseriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.inferenceCost.timeseries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getInferenceCostTimeseriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
