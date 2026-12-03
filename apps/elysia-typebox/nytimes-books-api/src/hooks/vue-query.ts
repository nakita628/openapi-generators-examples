import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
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

export function getListsBestSellersHistoryJsonQueryOptions(
  options?: Parameters<(typeof client.lists)['best-sellers']['history.json']['get']>[0],
) {
  return {
    queryKey: getListsBestSellersHistoryJsonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lists['best-sellers']['history.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.lists)['best-sellers']['history.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.lists)['best-sellers']['history.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListsBestSellersHistoryJsonQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getListsBestSellersHistoryJsonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lists['best-sellers']['history.json'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
