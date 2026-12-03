import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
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

export function injectReviewsSearchJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.reviews)['search.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.reviews)['search.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReviewsSearchJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
