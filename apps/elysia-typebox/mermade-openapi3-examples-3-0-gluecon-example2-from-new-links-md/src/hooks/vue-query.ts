import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getEmployeesKey() {
  return ['employees'] as const
}

export function getEmployeesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.employees>[0]>,
) {
  return ['employees', '/employees/{id}', toValue(params)] as const
}

export function getEmployeesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.employees>[0]>,
  options?: Parameters<ReturnType<typeof client.employees>['get']>[0],
) {
  return {
    queryKey: computed(() => getEmployeesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .employees(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEmployeesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.employees>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.employees>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.employees>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.employees>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmployeesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.employees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEmployeesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .employees(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
