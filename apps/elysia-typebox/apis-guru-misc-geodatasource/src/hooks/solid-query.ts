import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getCityKey() {
  return ['city'] as const
}

export function getCityQueryKey(options: Parameters<typeof client.city.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['city', '/city', keyArgs] as const
}

export function getCityQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.city.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.city.get>>['error'], null>,
>(options: Parameters<typeof client.city.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.city.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCityQueryKey>
  >({
    queryKey: getCityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.city.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCity<
  TData = Extract<Awaited<ReturnType<typeof client.city.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.city.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.city.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.city.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCityQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
