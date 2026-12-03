import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getGetcitystandardKey() {
  return ['getcitystandard'] as const
}

export function getGetcitystandardQueryKey(
  options: Parameters<typeof client.getcitystandard.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getcitystandard', '/getcitystandard', keyArgs] as const
}

export function getGetcitystandardQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getcitystandard.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getcitystandard.get>>['error'], null>,
>(options: Parameters<typeof client.getcitystandard.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getcitystandard.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetcitystandardQueryKey>
  >({
    queryKey: getGetcitystandardQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getcitystandard.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetcitystandard<
  TData = Extract<Awaited<ReturnType<typeof client.getcitystandard.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getcitystandard.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getcitystandard.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetcitystandardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getcitystandard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetcitystandardQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetcitystandard<
  TData = Extract<Awaited<ReturnType<typeof client.getcitystandard.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getcitystandard.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getcitystandard.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetcitystandardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getcitystandard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetcitystandardQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
