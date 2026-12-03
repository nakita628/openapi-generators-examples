import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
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

export function injectCache<
  TData = Extract<Awaited<ReturnType<typeof client.cache.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cache.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cache.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCacheQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cache.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCacheQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectStatus302<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['302']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['302']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['302']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus302QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['302']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatus302QueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectStatus204<
  TData = Extract<
    Awaited<ReturnType<(typeof client.status)['204']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['204']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.status)['204']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatus204QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.status)['204']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatus204QueryOptions<TData, TError>(clientOptions), ...query }
  })
}
