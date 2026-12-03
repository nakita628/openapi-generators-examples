import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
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

export function injectProductEpid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.product>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.product>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.product>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProductEpidQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectProductSummarySearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.product_summary.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.product_summary.search.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProductSummarySearchQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
