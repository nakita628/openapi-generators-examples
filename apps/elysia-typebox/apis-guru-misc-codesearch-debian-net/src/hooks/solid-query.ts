import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getSearchKey() {
  return ['search'] as const
}

export function getSearchperpackageKey() {
  return ['searchperpackage'] as const
}

export function getSearchQueryKey(options: Parameters<typeof client.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search', keyArgs] as const
}

export function getSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(options: Parameters<typeof client.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchQueryKey>
  >({
    queryKey: getSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSearchperpackageQueryKey(
  options: Parameters<typeof client.searchperpackage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['searchperpackage', '/searchperpackage', keyArgs] as const
}

export function getSearchperpackageQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.searchperpackage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.searchperpackage.get>>['error'], null>,
>(options: Parameters<typeof client.searchperpackage.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.searchperpackage.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchperpackageQueryKey>
  >({
    queryKey: getSearchperpackageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.searchperpackage.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchperpackage<
  TData = Extract<Awaited<ReturnType<typeof client.searchperpackage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.searchperpackage.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.searchperpackage.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSearchperpackageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.searchperpackage.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSearchperpackageQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
