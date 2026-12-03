import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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

export function getReviewsSearchJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.reviews)['search.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.reviews)['search.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.reviews)['search.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.reviews)['search.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReviewsSearchJsonQueryKey>
  >({
    queryKey: getReviewsSearchJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reviews['search.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.reviews)['search.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReviewsSearchJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.reviews)['search.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReviewsSearchJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReviewsSearchJson<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.reviews)['search.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReviewsSearchJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.reviews)['search.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReviewsSearchJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
