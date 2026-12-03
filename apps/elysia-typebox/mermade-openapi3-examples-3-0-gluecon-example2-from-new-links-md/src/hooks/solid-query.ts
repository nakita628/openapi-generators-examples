import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getEmployeesKey() {
  return ['employees'] as const
}

export function getEmployeesIdQueryKey(params: Parameters<typeof client.employees>[0]) {
  return ['employees', '/employees/{id}', params] as const
}

export function getEmployeesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.employees>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.employees>[0],
  options?: Parameters<ReturnType<typeof client.employees>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.employees>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmployeesIdQueryKey>
  >({
    queryKey: getEmployeesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .employees(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEmployeesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.employees>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.employees>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.employees>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEmployeesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.employees>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEmployeesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
