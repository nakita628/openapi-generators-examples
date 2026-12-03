import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getSearchJsonKey() {
  return ['search.json'] as const
}

export function getSearchJsonQueryKey(
  options: Parameters<(typeof client)['search.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search.json', '/search.json', keyArgs] as const
}

export function getSearchJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['search.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['search.json']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['search.json']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['search.json']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchJsonQueryKey>
  >({
    queryKey: getSearchJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['search.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['search.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['search.json']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['search.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['search.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSearchJsonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
