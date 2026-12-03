import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getLatestKey() {
  return ['latest'] as const
}

export function getLatestBaseCurrencyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.latest>[0]>,
) {
  return ['latest', '/latest/{base_currency}', toValue(params)] as const
}

export function getLatestBaseCurrencyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.latest>[0]>,
  options?: Parameters<ReturnType<typeof client.latest>['get']>[0],
) {
  return {
    queryKey: computed(() => getLatestBaseCurrencyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .latest(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLatestBaseCurrency<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.latest>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.latest>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.latest>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.latest>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.latest>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLatestBaseCurrencyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.latest>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLatestBaseCurrencyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .latest(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
