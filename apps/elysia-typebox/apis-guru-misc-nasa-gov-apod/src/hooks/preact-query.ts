import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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

export function useApod<
  TData = Extract<Awaited<ReturnType<typeof client.apod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apod.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.apod.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apod.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApodQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApod<
  TData = Extract<Awaited<ReturnType<typeof client.apod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apod.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.apod.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apod.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApodQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
