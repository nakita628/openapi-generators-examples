import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getTimestagsKey() {
  return ['timestags'] as const
}

export function getTimestagsQueryKey(options: Parameters<typeof client.timestags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['timestags', '/timestags', keyArgs] as const
}

export function getTimestagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.timestags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.timestags.get>>['error'], null>,
>(options: Parameters<typeof client.timestags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.timestags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTimestagsQueryKey>
  >({
    queryKey: getTimestagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.timestags.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTimestags<
  TData = Extract<Awaited<ReturnType<typeof client.timestags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.timestags.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.timestags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTimestagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.timestags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTimestagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTimestags<
  TData = Extract<Awaited<ReturnType<typeof client.timestags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.timestags.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.timestags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTimestagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.timestags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTimestagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
