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

export function getPetKey() {
  return ['pet'] as const
}

export function getPetIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.pet>[0]>) {
  return ['pet', '/pet/{id}', toValue(params)] as const
}

export function getPetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pet>[0]>,
  options?: Parameters<ReturnType<typeof client.pet>['get']>[0],
) {
  return {
    queryKey: computed(() => getPetIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .pet(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pet>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pet>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pet>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pet>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pet>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPetIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pet>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPetIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .pet(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutPetIdMutationKey() {
  return ['pet', '/pet/{id}', 'PUT'] as const
}

export function getPutPetIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pet>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.pet>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.pet>['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.pet>['put']>[0]
      options?: Parameters<ReturnType<typeof client.pet>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pet(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pet>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pet>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pet>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.pet>['put']>[0]
            options?: Parameters<ReturnType<typeof client.pet>['put']>[1]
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
  const mutationDefaults = getPutPetIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
