import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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

export function useSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useSearchperpackage<
  TData = Extract<Awaited<ReturnType<typeof client.searchperpackage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.searchperpackage.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.searchperpackage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchperpackageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.searchperpackage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSearchperpackageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSearchperpackage<
  TData = Extract<Awaited<ReturnType<typeof client.searchperpackage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.searchperpackage.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.searchperpackage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchperpackageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.searchperpackage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSearchperpackageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
