import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getCodeKey() {
  return ['code'] as const
}

export function getCodeCodeQueryKey(params: Parameters<typeof client.code>[0]) {
  return ['code', '/code/{code}', params] as const
}

export function getCodeCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.code>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.code>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.code>[0],
  options?: Parameters<ReturnType<typeof client.code>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.code>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCodeCodeQueryKey>
  >({
    queryKey: getCodeCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .code(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCodeCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.code>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.code>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.code>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.code>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCodeCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.code>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCodeCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCodeCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.code>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.code>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.code>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.code>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCodeCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.code>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCodeCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
