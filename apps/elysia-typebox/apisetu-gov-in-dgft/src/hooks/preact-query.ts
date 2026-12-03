import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1IecIecQueryKey(params: Parameters<typeof client.v1.iec>[0]) {
  return ['v1', '/v1/iec/{iec}', params] as const
}

export function getV1IecIecQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.iec>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.iec>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.iec>[0],
  options?: Parameters<ReturnType<typeof client.v1.iec>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1.iec>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1IecIecQueryKey>
  >({
    queryKey: getV1IecIecQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .iec(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1IecIec<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.iec>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.iec>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.iec>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.iec>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IecIecQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.iec>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1IecIecQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1IecIec<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.iec>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.iec>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.iec>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.iec>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1IecIecQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.iec>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1IecIecQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
