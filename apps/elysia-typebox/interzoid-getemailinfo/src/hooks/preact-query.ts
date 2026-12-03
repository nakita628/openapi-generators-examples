import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getGetemailinfoKey() {
  return ['getemailinfo'] as const
}

export function getGetemailinfoQueryKey(options: Parameters<typeof client.getemailinfo.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getemailinfo', '/getemailinfo', keyArgs] as const
}

export function getGetemailinfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getemailinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getemailinfo.get>>['error'], null>,
>(options: Parameters<typeof client.getemailinfo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getemailinfo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetemailinfoQueryKey>
  >({
    queryKey: getGetemailinfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getemailinfo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetemailinfo<
  TData = Extract<Awaited<ReturnType<typeof client.getemailinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getemailinfo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getemailinfo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetemailinfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getemailinfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetemailinfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetemailinfo<
  TData = Extract<Awaited<ReturnType<typeof client.getemailinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getemailinfo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getemailinfo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetemailinfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getemailinfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetemailinfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
