import { createQuery, queryOptions } from '@tanstack/svelte-query'
import type { CreateQueryOptions, QueryClient } from '@tanstack/svelte-query'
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

export function createNames<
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNamesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
