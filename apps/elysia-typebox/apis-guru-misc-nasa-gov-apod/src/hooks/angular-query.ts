import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getApodKey() {
  return ['apod'] as const
}

export function getApodQueryKey(options?: Parameters<typeof client.apod.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apod', '/apod', keyArgs] as const
}

export function getApodQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.apod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apod.get>>['error'], null>,
>(options?: Parameters<typeof client.apod.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.apod.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApodQueryKey>
  >({
    queryKey: getApodQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apod.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApod<
  TData = Extract<Awaited<ReturnType<typeof client.apod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apod.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.apod.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apod.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApodQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
