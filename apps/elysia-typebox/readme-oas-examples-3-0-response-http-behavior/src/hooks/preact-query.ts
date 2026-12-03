import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getCacheKey() {
  return ['cache'] as const
}

export function getStatusKey() {
  return ['status'] as const
}

export function getCacheQueryKey() {
  return ['cache', '/cache'] as const
}

export function getCacheQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cache.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cache.get>>['error'], null>,
>(options?: Parameters<typeof client.cache.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cache.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCacheQueryKey>
  >({
    queryKey: getCacheQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cache.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCache<
  TData = Extract<Awaited<ReturnType<typeof client.cache.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cache.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cache.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCacheQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cache.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCacheQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCache<
  TData = Extract<Awaited<ReturnType<typeof client.cache.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cache.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cache.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCacheQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cache.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCacheQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus302QueryKey() {
  return ['status', '/status/302'] as const
}

export function getStatus302QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['302']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['302']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['302']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['302']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus302QueryKey>
  >({
    queryKey: getStatus302QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['302'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus302<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['302']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['302']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['302']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus302QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['302']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus302QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus302<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['302']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['302']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['302']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus302QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['302']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus302QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatus204QueryKey() {
  return ['status', '/status/204'] as const
}

export function getStatus204QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['204']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['204']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.status)['204']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['204']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatus204QueryKey>
  >({
    queryKey: getStatus204QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status['204'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus204<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['204']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['204']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['204']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus204QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['204']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatus204QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus204<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['204']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['204']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['204']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus204QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['204']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatus204QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
