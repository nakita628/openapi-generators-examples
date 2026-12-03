import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getCustomsearchKey() {
  return ['customsearch'] as const
}

export function getCustomsearchV1QueryKey(
  options?: Parameters<typeof client.customsearch.v1.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customsearch', '/customsearch/v1', keyArgs] as const
}

export function getCustomsearchV1QueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.customsearch.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.customsearch.v1.get>>['error'], null>,
>(options?: Parameters<typeof client.customsearch.v1.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.customsearch.v1.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCustomsearchV1QueryKey>
  >({
    queryKey: getCustomsearchV1QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.customsearch.v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCustomsearchV1<
  TData = Extract<Awaited<ReturnType<typeof client.customsearch.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.customsearch.v1.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.customsearch.v1.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCustomsearchV1QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.customsearch.v1.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCustomsearchV1QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCustomsearchV1<
  TData = Extract<Awaited<ReturnType<typeof client.customsearch.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.customsearch.v1.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.customsearch.v1.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCustomsearchV1QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.customsearch.v1.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCustomsearchV1QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCustomsearchV1SiterestrictQueryKey(
  options?: Parameters<typeof client.customsearch.v1.siterestrict.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customsearch', '/customsearch/v1/siterestrict', keyArgs] as const
}

export function getCustomsearchV1SiterestrictQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.customsearch.v1.siterestrict.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.customsearch.v1.siterestrict.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.customsearch.v1.siterestrict.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.customsearch.v1.siterestrict.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomsearchV1SiterestrictQueryKey>
  >({
    queryKey: getCustomsearchV1SiterestrictQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.customsearch.v1.siterestrict.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCustomsearchV1Siterestrict<
  TData = Extract<
    Awaited<ReturnType<typeof client.customsearch.v1.siterestrict.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.customsearch.v1.siterestrict.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.customsearch.v1.siterestrict.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomsearchV1SiterestrictQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.customsearch.v1.siterestrict.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCustomsearchV1SiterestrictQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCustomsearchV1Siterestrict<
  TData = Extract<
    Awaited<ReturnType<typeof client.customsearch.v1.siterestrict.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.customsearch.v1.siterestrict.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.customsearch.v1.siterestrict.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomsearchV1SiterestrictQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.customsearch.v1.siterestrict.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCustomsearchV1SiterestrictQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
