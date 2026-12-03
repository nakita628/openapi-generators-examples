import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getAnythingKey() {
  return ['anything'] as const
}

export function getAnythingQueryKey() {
  return ['anything', '/anything'] as const
}

export function getAnythingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.anything.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.get>>['error'], null>,
>(options?: Parameters<typeof client.anything.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.anything.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingQueryKey>
  >({
    queryKey: getAnythingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAnything<
  TData = Extract<Awaited<ReturnType<typeof client.anything.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.anything.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnythingQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
