import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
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

export function getAllocationQueryOptions(options: Parameters<typeof client.allocation.get>[0]) {
  return {
    queryKey: getAllocationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.allocation.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAllocation<
  TData = Extract<Awaited<ReturnType<typeof client.allocation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.allocation.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.allocation.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.allocation.get>>, { error: null }>['data'],
          ReturnType<typeof getAllocationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.allocation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAllocationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.allocation.get({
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

export function getAssetsQueryKey(options: Parameters<typeof client.assets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets', keyArgs] as const
}

export function getAssetsQueryOptions(options: Parameters<typeof client.assets.get>[0]) {
  return {
    queryKey: getAssetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.assets.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAssets<
  TData = Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assets.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
          ReturnType<typeof getAssetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.assets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAssetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.assets.get({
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

export function getCloudCostQueryKey(options: Parameters<typeof client.cloudCost.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cloudCost', '/cloudCost', keyArgs] as const
}

export function getCloudCostQueryOptions(options: Parameters<typeof client.cloudCost.get>[0]) {
  return {
    queryKey: getCloudCostQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cloudCost.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCloudCost<
  TData = Extract<Awaited<ReturnType<typeof client.cloudCost.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cloudCost.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.cloudCost.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.cloudCost.get>>, { error: null }>['data'],
          ReturnType<typeof getCloudCostQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.cloudCost.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCloudCostQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cloudCost.get({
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

export function getInferenceCostTotalQueryKey(
  options: Parameters<typeof client.inferenceCost.total.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inferenceCost', '/inferenceCost/total', keyArgs] as const
}

export function getInferenceCostTotalQueryOptions(
  options: Parameters<typeof client.inferenceCost.total.get>[0],
) {
  return {
    queryKey: getInferenceCostTotalQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.inferenceCost.total.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.inferenceCost.total.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.inferenceCost.total.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInferenceCostTotalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.inferenceCost.total.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInferenceCostTotalQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.inferenceCost.total.get({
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

export function getInferenceCostTimeseriesQueryKey(
  options: Parameters<typeof client.inferenceCost.timeseries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inferenceCost', '/inferenceCost/timeseries', keyArgs] as const
}

export function getInferenceCostTimeseriesQueryOptions(
  options: Parameters<typeof client.inferenceCost.timeseries.get>[0],
) {
  return {
    queryKey: getInferenceCostTimeseriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.inferenceCost.timeseries.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.inferenceCost.timeseries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.inferenceCost.timeseries.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInferenceCostTimeseriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.inferenceCost.timeseries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInferenceCostTimeseriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.inferenceCost.timeseries.get({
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
