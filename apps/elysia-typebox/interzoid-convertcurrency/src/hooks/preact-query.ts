import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getConvertcurrencyKey() {
  return ['convertcurrency'] as const
}

export function getConvertcurrencyQueryKey(
  options: Parameters<typeof client.convertcurrency.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['convertcurrency', '/convertcurrency', keyArgs] as const
}

export function getConvertcurrencyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.convertcurrency.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.convertcurrency.get>>['error'], null>,
>(options: Parameters<typeof client.convertcurrency.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.convertcurrency.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConvertcurrencyQueryKey>
  >({
    queryKey: getConvertcurrencyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.convertcurrency.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConvertcurrency<
  TData = Extract<Awaited<ReturnType<typeof client.convertcurrency.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.convertcurrency.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.convertcurrency.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConvertcurrencyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.convertcurrency.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getConvertcurrencyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConvertcurrency<
  TData = Extract<Awaited<ReturnType<typeof client.convertcurrency.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.convertcurrency.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.convertcurrency.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConvertcurrencyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.convertcurrency.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getConvertcurrencyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
