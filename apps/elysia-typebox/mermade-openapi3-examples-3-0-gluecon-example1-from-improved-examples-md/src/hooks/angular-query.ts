import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getNamesKey() {
  return ['names'] as const
}

export function getNamesQueryKey() {
  return ['names', '/names'] as const
}

export function getNamesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.get>>['error'], null>,
>(options?: Parameters<typeof client.names.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.names.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNamesQueryKey>
  >({
    queryKey: getNamesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectNames<
  TData = Extract<Awaited<ReturnType<typeof client.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.names.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.names.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNamesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
