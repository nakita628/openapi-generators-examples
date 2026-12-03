import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getReviewsKey() {
  return ['reviews'] as const
}

export function getReviewsSearchJsonQueryKey(
  options?: Parameters<(typeof client.reviews)['search.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reviews', '/reviews/search.json', keyArgs] as const
}

export function getReviewsSearchJsonQueryOptions(
  options?: Parameters<(typeof client.reviews)['search.json']['get']>[0],
) {
  return {
    queryKey: getReviewsSearchJsonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.reviews['search.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReviewsSearchJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.reviews)['search.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.reviews)['search.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.reviews)['search.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.reviews)['search.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReviewsSearchJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.reviews)['search.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReviewsSearchJsonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.reviews['search.json'].get({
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
