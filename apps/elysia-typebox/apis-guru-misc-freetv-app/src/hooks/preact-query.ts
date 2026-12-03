import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getServicesKey() {
  return ['services'] as const
}

export function getServicesQueryKey(options: Parameters<typeof client.services.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services', keyArgs] as const
}

export function getServicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.get>>['error'], null>,
>(options: Parameters<typeof client.services.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServicesQueryKey>
  >({
    queryKey: getServicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.services.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useServices<
  TData = Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getServicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServices<
  TData = Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getServicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
