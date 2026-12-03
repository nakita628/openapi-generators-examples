import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createCodeCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.code>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.code>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.code>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.code>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCodeCodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.code>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCodeCodeQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
