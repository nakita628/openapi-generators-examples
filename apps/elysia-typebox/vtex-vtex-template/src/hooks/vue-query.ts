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

export function getPetsKey() {
  return ['pets'] as const
}

export function getPetsQueryKey(options?: Parameters<typeof client.pets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pets', '/pets', keyArgs] as const
}

export function getPetsQueryOptions(options?: Parameters<typeof client.pets.get>[0]) {
  return {
    queryKey: getPetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePets<
  TData = Extract<Awaited<ReturnType<typeof client.pets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.pets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.pets.get>>, { error: null }>['data'],
          ReturnType<typeof getPetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pets.get({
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

export function getPostPetsMutationKey() {
  return ['pets', '/pets', 'POST'] as const
}

export function getPostPetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pets.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.pets.post>[0]
      options?: Parameters<typeof client.pets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPets<
  TError = Exclude<Awaited<ReturnType<typeof client.pets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.pets.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.pets.post>[0]
            options?: Parameters<typeof client.pets.post>[1]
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
  const mutationDefaults = getPostPetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPetsPetIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.pets>[0]>) {
  return ['pets', '/pets/{petId}', toValue(params)] as const
}

export function getPetsPetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pets>[0]>,
  options?: Parameters<ReturnType<typeof client.pets>['get']>[0],
) {
  return {
    queryKey: computed(() => getPetsPetIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .pets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePetsPetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pets>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPetsPetIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPetsPetIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .pets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
