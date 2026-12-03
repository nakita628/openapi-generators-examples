import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getV2Key() {
  return ['v2'] as const
}

export function getV2HealthLiveQueryKey() {
  return ['v2', '/v2/health/live'] as const
}

export function getV2HealthLiveQueryOptions(
  options?: Parameters<typeof client.v2.health.live.get>[0],
) {
  return {
    queryKey: getV2HealthLiveQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.health.live.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2HealthLive<
  TData = Extract<Awaited<ReturnType<typeof client.v2.health.live.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.health.live.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.health.live.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.health.live.get>>, { error: null }>['data'],
          ReturnType<typeof getV2HealthLiveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.health.live.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2HealthLiveQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.health.live.get({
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

export function getV2HealthReadyQueryKey() {
  return ['v2', '/v2/health/ready'] as const
}

export function getV2HealthReadyQueryOptions(
  options?: Parameters<typeof client.v2.health.ready.get>[0],
) {
  return {
    queryKey: getV2HealthReadyQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.health.ready.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2HealthReady<
  TData = Extract<Awaited<ReturnType<typeof client.v2.health.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.health.ready.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.health.ready.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.health.ready.get>>, { error: null }>['data'],
          ReturnType<typeof getV2HealthReadyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.health.ready.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2HealthReadyQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.health.ready.get({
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

export function getV2IndexQueryKey() {
  return ['v2', '/v2/'] as const
}

export function getV2IndexQueryOptions(options?: Parameters<typeof client.v2.get>[0]) {
  return {
    queryKey: getV2IndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Index<
  TData = Extract<Awaited<ReturnType<typeof client.v2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.get>>, { error: null }>['data'],
          ReturnType<typeof getV2IndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2IndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.get({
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
