import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getProductKey() {
  return ['product'] as const
}

export function getProductSummaryKey() {
  return ['product_summary'] as const
}

export function getProductEpidQueryKey(params: Parameters<typeof client.product>[0]) {
  return ['product', '/product/{epid}', params] as const
}

export function getProductEpidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.product>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.product>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.product>[0],
  options?: Parameters<ReturnType<typeof client.product>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.product>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProductEpidQueryKey>
  >({
    queryKey: getProductEpidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .product(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProductEpid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.product>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.product>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.product>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.product>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductEpidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.product>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProductEpidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProductEpid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.product>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.product>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.product>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.product>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductEpidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.product>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProductEpidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProductSummarySearchQueryKey(
  options?: Parameters<typeof client.product_summary.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product_summary', '/product_summary/search', keyArgs] as const
}

export function getProductSummarySearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.product_summary.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.product_summary.search.get>>['error'], null>,
>(options?: Parameters<typeof client.product_summary.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.product_summary.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProductSummarySearchQueryKey>
  >({
    queryKey: getProductSummarySearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.product_summary.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProductSummarySearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.product_summary.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.product_summary.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.product_summary.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductSummarySearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.product_summary.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProductSummarySearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProductSummarySearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.product_summary.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.product_summary.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.product_summary.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductSummarySearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.product_summary.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProductSummarySearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
