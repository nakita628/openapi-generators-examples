import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getPetKey() {
  return ['pet'] as const
}

export function getPetIdQueryKey(params: Parameters<typeof client.pet>[0]) {
  return ['pet', '/pet/{id}', params] as const
}

export function getPetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pet>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pet>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pet>[0],
  options?: Parameters<ReturnType<typeof client.pet>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.pet>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPetIdQueryKey>
  >({
    queryKey: getPetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .pet(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pet>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pet>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.pet>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pet>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPetIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pet>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPetIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutPetIdMutationKey() {
  return ['pet', '/pet/{id}', 'PUT'] as const
}

export function getPutPetIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pet>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.pet>[0]) {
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
      const { data, error } = await client.pet(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pet>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.pet>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutPetIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
