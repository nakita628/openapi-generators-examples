import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getGetcurrencyrateKey() {
  return ['getcurrencyrate'] as const
}

export function getGetcurrencyrateQueryKey(
  options: Parameters<typeof client.getcurrencyrate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getcurrencyrate', '/getcurrencyrate', keyArgs] as const
}

export function getGetcurrencyrateQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getcurrencyrate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getcurrencyrate.get>>['error'], null>,
>(options: Parameters<typeof client.getcurrencyrate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getcurrencyrate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetcurrencyrateQueryKey>
  >({
    queryKey: getGetcurrencyrateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getcurrencyrate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetcurrencyrate<
  TData = Extract<Awaited<ReturnType<typeof client.getcurrencyrate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getcurrencyrate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getcurrencyrate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetcurrencyrateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getcurrencyrate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetcurrencyrateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetcurrencyrate<
  TData = Extract<Awaited<ReturnType<typeof client.getcurrencyrate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getcurrencyrate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getcurrencyrate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetcurrencyrateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getcurrencyrate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetcurrencyrateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
