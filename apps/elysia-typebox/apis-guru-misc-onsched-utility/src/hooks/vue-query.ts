import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getUtilityKey() {
  return ['utility'] as const
}

export function getUtilityV1HealthHeartbeatQueryKey() {
  return ['utility', '/utility/v1/health/heartbeat'] as const
}

export function getUtilityV1HealthHeartbeatQueryOptions(
  options?: Parameters<typeof client.utility.v1.health.heartbeat.get>[0],
) {
  return {
    queryKey: getUtilityV1HealthHeartbeatQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.utility.v1.health.heartbeat.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.utility.v1.health.heartbeat.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.utility.v1.health.heartbeat.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUtilityV1HealthHeartbeatQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.utility.v1.health.heartbeat.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUtilityV1HealthHeartbeatQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.utility.v1.health.heartbeat.get({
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

export function getUtilityV1HealthThreadinfoQueryKey() {
  return ['utility', '/utility/v1/health/threadinfo'] as const
}

export function getUtilityV1HealthThreadinfoQueryOptions(
  options?: Parameters<typeof client.utility.v1.health.threadinfo.get>[0],
) {
  return {
    queryKey: getUtilityV1HealthThreadinfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.utility.v1.health.threadinfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.utility.v1.health.threadinfo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.utility.v1.health.threadinfo.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUtilityV1HealthThreadinfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.utility.v1.health.threadinfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUtilityV1HealthThreadinfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.utility.v1.health.threadinfo.get({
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
