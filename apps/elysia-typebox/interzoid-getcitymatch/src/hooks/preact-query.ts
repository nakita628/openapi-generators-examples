import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getGetcitymatchKey() {
  return ['getcitymatch'] as const
}

export function getGetcitymatchQueryKey(options: Parameters<typeof client.getcitymatch.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getcitymatch', '/getcitymatch', keyArgs] as const
}

export function getGetcitymatchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getcitymatch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getcitymatch.get>>['error'], null>,
>(options: Parameters<typeof client.getcitymatch.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getcitymatch.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetcitymatchQueryKey>
  >({
    queryKey: getGetcitymatchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getcitymatch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetcitymatch<
  TData = Extract<Awaited<ReturnType<typeof client.getcitymatch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getcitymatch.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getcitymatch.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetcitymatchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getcitymatch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetcitymatchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetcitymatch<
  TData = Extract<Awaited<ReturnType<typeof client.getcitymatch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getcitymatch.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getcitymatch.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetcitymatchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getcitymatch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetcitymatchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
