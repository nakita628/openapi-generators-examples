import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getArticlesearchJsonKey() {
  return ['articlesearch.json'] as const
}

export function getArticlesearchJsonQueryKey(
  options?: Parameters<(typeof client)['articlesearch.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['articlesearch.json', '/articlesearch.json', keyArgs] as const
}

export function getArticlesearchJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['articlesearch.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['articlesearch.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['articlesearch.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['articlesearch.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getArticlesearchJsonQueryKey>
  >({
    queryKey: getArticlesearchJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['articlesearch.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useArticlesearchJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['articlesearch.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['articlesearch.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['articlesearch.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesearchJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['articlesearch.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getArticlesearchJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseArticlesearchJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['articlesearch.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['articlesearch.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['articlesearch.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getArticlesearchJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['articlesearch.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getArticlesearchJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
