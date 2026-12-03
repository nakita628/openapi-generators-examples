import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getGetcompanymatchKey() {
  return ['getcompanymatch'] as const
}

export function getGetcompanymatchQueryKey(
  options: Parameters<typeof client.getcompanymatch.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getcompanymatch', '/getcompanymatch', keyArgs] as const
}

export function getGetcompanymatchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getcompanymatch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getcompanymatch.get>>['error'], null>,
>(options: Parameters<typeof client.getcompanymatch.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getcompanymatch.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetcompanymatchQueryKey>
  >({
    queryKey: getGetcompanymatchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getcompanymatch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetcompanymatch<
  TData = Extract<Awaited<ReturnType<typeof client.getcompanymatch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getcompanymatch.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.getcompanymatch.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGetcompanymatchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getcompanymatch.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetcompanymatchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
