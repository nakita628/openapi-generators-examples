import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getListsKey() {
  return ['lists'] as const
}

export function getListsBestSellersHistoryJsonQueryKey(
  options?: Parameters<(typeof client.lists)['best-sellers']['history.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lists', '/lists/best-sellers/history.json', keyArgs] as const
}

export function getListsBestSellersHistoryJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.lists)['best-sellers']['history.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lists)['best-sellers']['history.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.lists)['best-sellers']['history.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.lists)['best-sellers']['history.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListsBestSellersHistoryJsonQueryKey>
  >({
    queryKey: getListsBestSellersHistoryJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lists['best-sellers']['history.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useListsBestSellersHistoryJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.lists)['best-sellers']['history.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lists)['best-sellers']['history.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.lists)['best-sellers']['history.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsBestSellersHistoryJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.lists)['best-sellers']['history.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getListsBestSellersHistoryJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseListsBestSellersHistoryJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.lists)['best-sellers']['history.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lists)['best-sellers']['history.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.lists)['best-sellers']['history.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsBestSellersHistoryJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.lists)['best-sellers']['history.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getListsBestSellersHistoryJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
