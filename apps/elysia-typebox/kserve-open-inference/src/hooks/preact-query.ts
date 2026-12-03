import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getV2Key() {
  return ['v2'] as const
}

export function getV2HealthLiveQueryKey() {
  return ['v2', '/v2/health/live'] as const
}

export function getV2HealthLiveQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.health.live.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.health.live.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.health.live.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.health.live.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2HealthLiveQueryKey>
  >({
    queryKey: getV2HealthLiveQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.health.live.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2HealthLive<
  TData = Extract<Awaited<ReturnType<typeof client.v2.health.live.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.health.live.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.health.live.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2HealthLiveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.health.live.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2HealthLiveQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2HealthLive<
  TData = Extract<Awaited<ReturnType<typeof client.v2.health.live.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.health.live.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.health.live.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2HealthLiveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.health.live.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2HealthLiveQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2HealthReadyQueryKey() {
  return ['v2', '/v2/health/ready'] as const
}

export function getV2HealthReadyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.health.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.health.ready.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.health.ready.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.health.ready.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2HealthReadyQueryKey>
  >({
    queryKey: getV2HealthReadyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.health.ready.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2HealthReady<
  TData = Extract<Awaited<ReturnType<typeof client.v2.health.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.health.ready.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.health.ready.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2HealthReadyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.health.ready.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2HealthReadyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2HealthReady<
  TData = Extract<Awaited<ReturnType<typeof client.v2.health.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.health.ready.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.health.ready.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2HealthReadyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.health.ready.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2HealthReadyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2IndexQueryKey() {
  return ['v2', '/v2/'] as const
}

export function getV2IndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2IndexQueryKey>
  >({
    queryKey: getV2IndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Index<
  TData = Extract<Awaited<ReturnType<typeof client.v2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2IndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Index<
  TData = Extract<Awaited<ReturnType<typeof client.v2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2IndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
