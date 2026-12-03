import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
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

export function injectEmployeesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.employees>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.employees>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.employees>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.employees>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEmployeesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}
