import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getGetareacodeKey() {
  return ['getareacode'] as const
}

export function getGetareacodeQueryKey(options: Parameters<typeof client.getareacode.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getareacode', '/getareacode', keyArgs] as const
}

export function getGetareacodeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getareacode.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getareacode.get>>['error'], null>,
>(options: Parameters<typeof client.getareacode.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getareacode.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetareacodeQueryKey>
  >({
    queryKey: getGetareacodeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getareacode.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetareacode<
  TData = Extract<Awaited<ReturnType<typeof client.getareacode.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getareacode.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getareacode.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetareacodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getareacode.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetareacodeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetareacode<
  TData = Extract<Awaited<ReturnType<typeof client.getareacode.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getareacode.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getareacode.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetareacodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getareacode.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetareacodeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
