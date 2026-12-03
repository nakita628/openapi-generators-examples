import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getGetcountrystandardKey() {
  return ['getcountrystandard'] as const
}

export function getGetcountrystandardQueryKey(
  options: Parameters<typeof client.getcountrystandard.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getcountrystandard', '/getcountrystandard', keyArgs] as const
}

export function getGetcountrystandardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.getcountrystandard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getcountrystandard.get>>['error'], null>,
>(options: Parameters<typeof client.getcountrystandard.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getcountrystandard.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetcountrystandardQueryKey>
  >({
    queryKey: getGetcountrystandardQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getcountrystandard.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetcountrystandard<
  TData = Extract<
    Awaited<ReturnType<typeof client.getcountrystandard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getcountrystandard.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getcountrystandard.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetcountrystandardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getcountrystandard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetcountrystandardQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetcountrystandard<
  TData = Extract<
    Awaited<ReturnType<typeof client.getcountrystandard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getcountrystandard.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getcountrystandard.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetcountrystandardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getcountrystandard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetcountrystandardQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
