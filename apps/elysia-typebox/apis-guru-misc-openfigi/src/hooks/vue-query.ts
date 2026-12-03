import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getMappingKey() {
  return ['mapping'] as const
}

export function getPostMappingMutationKey() {
  return ['mapping', '/mapping', 'POST'] as const
}

export function getPostMappingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mapping.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mapping.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mapping.post>[0]
      options?: Parameters<typeof client.mapping.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMappingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mapping.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMapping<
  TError = Exclude<Awaited<ReturnType<typeof client.mapping.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.mapping.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.mapping.post>[0]
            options?: Parameters<typeof client.mapping.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMappingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMappingValuesKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.mapping.values>[0]>,
) {
  return ['mapping', '/mapping/values/{key}', toValue(params)] as const
}

export function getMappingValuesKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.mapping.values>[0]>,
  options?: Parameters<ReturnType<typeof client.mapping.values>['get']>[0],
) {
  return {
    queryKey: computed(() => getMappingValuesKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mapping
        .values(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMappingValuesKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mapping.values>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mapping.values>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mapping.values>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mapping.values>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mapping.values>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMappingValuesKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.mapping.values>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMappingValuesKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mapping
          .values(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
