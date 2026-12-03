import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createV2HealthLive<
  TData = Extract<Awaited<ReturnType<typeof client.v2.health.live.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.health.live.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v2.health.live.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV2HealthLiveQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.health.live.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2HealthLiveQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createV2HealthReady<
  TData = Extract<Awaited<ReturnType<typeof client.v2.health.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.health.ready.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v2.health.ready.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV2HealthReadyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.health.ready.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2HealthReadyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createV2Index<
  TData = Extract<Awaited<ReturnType<typeof client.v2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v2.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV2IndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2IndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
