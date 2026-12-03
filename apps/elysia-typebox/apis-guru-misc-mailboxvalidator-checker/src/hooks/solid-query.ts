import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1EmailFreeQueryKey(options: Parameters<typeof client.v1.email.free.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/email/free', keyArgs] as const
}

export function getV1EmailFreeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.email.free.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.email.free.get>>['error'], null>,
>(options: Parameters<typeof client.v1.email.free.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.email.free.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1EmailFreeQueryKey>
  >({
    queryKey: getV1EmailFreeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.email.free.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1EmailFree<
  TData = Extract<Awaited<ReturnType<typeof client.v1.email.free.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.email.free.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.email.free.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1EmailFreeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.email.free.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1EmailFreeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
