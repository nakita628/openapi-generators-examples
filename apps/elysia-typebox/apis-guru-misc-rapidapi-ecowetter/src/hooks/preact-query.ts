import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getPublicKey() {
  return ['public'] as const
}

export function getPublicHistoryQueryKey(
  options?: Parameters<typeof client.public.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['public', '/public/history', keyArgs] as const
}

export function getPublicHistoryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.public.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.public.history.get>>['error'], null>,
>(options?: Parameters<typeof client.public.history.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.public.history.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPublicHistoryQueryKey>
  >({
    queryKey: getPublicHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.public.history.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePublicHistory<
  TData = Extract<Awaited<ReturnType<typeof client.public.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.public.history.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.public.history.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPublicHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.public.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPublicHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePublicHistory<
  TData = Extract<Awaited<ReturnType<typeof client.public.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.public.history.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.public.history.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPublicHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.public.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPublicHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
