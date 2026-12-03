import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getAddressKey() {
  return ['{address}'] as const
}

export function getAddressQueryKey(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return ['{address}', '/{address}', toValue(params)] as const
}

export function getAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['get']>[0],
) {
  return {
    queryKey: computed(() => getAddressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAddress<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          ReturnType<typeof getAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAddressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
