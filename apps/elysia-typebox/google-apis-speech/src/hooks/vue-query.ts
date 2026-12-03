import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getV2beta1Key() {
  return ['v2beta1'] as const
}

export function getV2beta1NameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
) {
  return ['v2beta1', '/v2beta1/{name}', toValue(params)] as const
}

export function getV2beta1NameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2beta1NameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2beta1(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1NameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2beta1NameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2beta1(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2beta1NameOperationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/{name}/operations', toValue(params), keyArgs] as const
}

export function getV2beta1NameOperationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1>['operations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2beta1NameOperationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2beta1(toValue(params))
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2beta1NameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['operations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1>['operations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1>['operations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1NameOperationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2beta1NameOperationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2beta1(toValue(params))
          .operations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
