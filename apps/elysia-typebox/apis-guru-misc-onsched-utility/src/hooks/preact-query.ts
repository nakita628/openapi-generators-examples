import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getUtilityKey() {
  return ['utility'] as const
}

export function getUtilityV1HealthHeartbeatQueryKey() {
  return ['utility', '/utility/v1/health/heartbeat'] as const
}

export function getUtilityV1HealthHeartbeatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.utility.v1.health.heartbeat.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.utility.v1.health.heartbeat.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.utility.v1.health.heartbeat.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.utility.v1.health.heartbeat.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUtilityV1HealthHeartbeatQueryKey>
  >({
    queryKey: getUtilityV1HealthHeartbeatQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.utility.v1.health.heartbeat.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUtilityV1HealthHeartbeat<
  TData = Extract<
    Awaited<ReturnType<typeof client.utility.v1.health.heartbeat.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.utility.v1.health.heartbeat.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.utility.v1.health.heartbeat.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUtilityV1HealthHeartbeatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.utility.v1.health.heartbeat.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUtilityV1HealthHeartbeatQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUtilityV1HealthHeartbeat<
  TData = Extract<
    Awaited<ReturnType<typeof client.utility.v1.health.heartbeat.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.utility.v1.health.heartbeat.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.utility.v1.health.heartbeat.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUtilityV1HealthHeartbeatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.utility.v1.health.heartbeat.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUtilityV1HealthHeartbeatQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUtilityV1HealthThreadinfoQueryKey() {
  return ['utility', '/utility/v1/health/threadinfo'] as const
}

export function getUtilityV1HealthThreadinfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.utility.v1.health.threadinfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.utility.v1.health.threadinfo.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.utility.v1.health.threadinfo.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.utility.v1.health.threadinfo.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUtilityV1HealthThreadinfoQueryKey>
  >({
    queryKey: getUtilityV1HealthThreadinfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.utility.v1.health.threadinfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUtilityV1HealthThreadinfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.utility.v1.health.threadinfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.utility.v1.health.threadinfo.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.utility.v1.health.threadinfo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUtilityV1HealthThreadinfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.utility.v1.health.threadinfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUtilityV1HealthThreadinfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUtilityV1HealthThreadinfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.utility.v1.health.threadinfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.utility.v1.health.threadinfo.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.utility.v1.health.threadinfo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUtilityV1HealthThreadinfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.utility.v1.health.threadinfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUtilityV1HealthThreadinfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
