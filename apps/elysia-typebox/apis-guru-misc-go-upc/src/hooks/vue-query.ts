import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getCodeKey() {
  return ['code'] as const
}

export function getCodeCodeQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.code>[0]>) {
  return ['code', '/code/{code}', toValue(params)] as const
}

export function getCodeCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.code>[0]>,
  options?: Parameters<ReturnType<typeof client.code>['get']>[0],
) {
  return {
    queryKey: computed(() => getCodeCodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .code(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCodeCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.code>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.code>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.code>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.code>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.code>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCodeCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.code>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCodeCodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .code(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
