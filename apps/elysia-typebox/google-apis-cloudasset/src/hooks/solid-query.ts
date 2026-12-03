import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1p7beta1Key() {
  return ['v1p7beta1'] as const
}

export function getV1p7beta1NameQueryKey(params: Parameters<typeof client.v1p7beta1>[0]) {
  return ['v1p7beta1', '/v1p7beta1/{name}', params] as const
}

export function getV1p7beta1NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1p7beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1p7beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1p7beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1p7beta1>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1p7beta1>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1p7beta1NameQueryKey>
  >({
    queryKey: getV1p7beta1NameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1p7beta1(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1p7beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1p7beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1p7beta1>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1p7beta1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1p7beta1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1p7beta1NameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1p7beta1>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1p7beta1NameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
