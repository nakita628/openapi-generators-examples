import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getLatestKey() {
  return ['latest'] as const
}

export function getLatestBaseCurrencyQueryKey(params: Parameters<typeof client.latest>[0]) {
  return ['latest', '/latest/{base_currency}', params] as const
}

export function getLatestBaseCurrencyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.latest>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.latest>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.latest>[0],
  options?: Parameters<ReturnType<typeof client.latest>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.latest>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLatestBaseCurrencyQueryKey>
  >({
    queryKey: getLatestBaseCurrencyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .latest(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLatestBaseCurrency<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.latest>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.latest>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.latest>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.latest>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLatestBaseCurrencyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.latest>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLatestBaseCurrencyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
