import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getQueryJsonKey() {
  return ['query.json'] as const
}

export function getQueryJsonQueryKey(
  options?: Parameters<(typeof client)['query.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['query.json', '/query.json', keyArgs] as const
}

export function getQueryJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['query.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['query.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['query.json']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['query.json']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQueryJsonQueryKey>
  >({
    queryKey: getQueryJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['query.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectQueryJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['query.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['query.json']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['query.json']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQueryJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['query.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQueryJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
