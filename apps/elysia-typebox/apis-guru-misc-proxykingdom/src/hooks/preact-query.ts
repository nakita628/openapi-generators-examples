import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getProxyKey() {
  return ['proxy'] as const
}

export function getProxyQueryKey(options: Parameters<typeof client.proxy.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['proxy', '/proxy', keyArgs] as const
}

export function getProxyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.proxy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.proxy.get>>['error'], null>,
>(options: Parameters<typeof client.proxy.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.proxy.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProxyQueryKey>
  >({
    queryKey: getProxyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.proxy.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProxy<
  TData = Extract<Awaited<ReturnType<typeof client.proxy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.proxy.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.proxy.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProxyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.proxy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getProxyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProxy<
  TData = Extract<Awaited<ReturnType<typeof client.proxy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.proxy.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.proxy.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProxyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.proxy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getProxyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
