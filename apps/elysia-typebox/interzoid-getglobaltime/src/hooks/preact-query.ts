import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getGetglobaltimeKey() {
  return ['getglobaltime'] as const
}

export function getGetglobaltimeQueryKey(options: Parameters<typeof client.getglobaltime.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getglobaltime', '/getglobaltime', keyArgs] as const
}

export function getGetglobaltimeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getglobaltime.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getglobaltime.get>>['error'], null>,
>(options: Parameters<typeof client.getglobaltime.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getglobaltime.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetglobaltimeQueryKey>
  >({
    queryKey: getGetglobaltimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getglobaltime.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetglobaltime<
  TData = Extract<Awaited<ReturnType<typeof client.getglobaltime.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getglobaltime.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getglobaltime.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetglobaltimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getglobaltime.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetglobaltimeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetglobaltime<
  TData = Extract<Awaited<ReturnType<typeof client.getglobaltime.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getglobaltime.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getglobaltime.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetglobaltimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getglobaltime.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetglobaltimeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
