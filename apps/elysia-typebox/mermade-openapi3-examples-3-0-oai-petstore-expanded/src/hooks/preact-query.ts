import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getPetsKey() {
  return ['pets'] as const
}

export function getPetsQueryKey(options?: Parameters<typeof client.pets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pets', '/pets', keyArgs] as const
}

export function getPetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.pets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pets.get>>['error'], null>,
>(options?: Parameters<typeof client.pets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPetsQueryKey>
  >({
    queryKey: getPetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePets<
  TData = Extract<Awaited<ReturnType<typeof client.pets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePets<
  TData = Extract<Awaited<ReturnType<typeof client.pets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      body: Parameters<typeof client.pets.post>[0]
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.pets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.pets.post>[0]
          options?: Parameters<typeof client.pets.post>[1]
        },
        TOnMutateResult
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

export function getPetsIdQueryKey(params: Parameters<typeof client.pets>[0]) {
  return ['pets', '/pets/{id}', params] as const
}

export function getPetsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pets>[0],
  options?: Parameters<ReturnType<typeof client.pets>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.pets>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPetsIdQueryKey>
  >({
    queryKey: getPetsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .pets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPetsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPetsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeletePetsIdMutationKey() {
  return ['pets', '/pets/{id}', 'DELETE'] as const
}

export function getDeletePetsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.pets>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.pets>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.pets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.pets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePetsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.pets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.pets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.pets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePetsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
