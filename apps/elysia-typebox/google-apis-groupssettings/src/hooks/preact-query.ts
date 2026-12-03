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

export function getGroupUniqueIdKey() {
  return ['{groupUniqueId}'] as const
}

export function getGroupUniqueIdQueryKey(params: Parameters<typeof client>[0]) {
  return ['{groupUniqueId}', '/{groupUniqueId}', params] as const
}

export function getGroupUniqueIdQueryOptions<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(params: Parameters<typeof client>[0], options?: Parameters<ReturnType<typeof client>['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupUniqueIdQueryKey>
  >({
    queryKey: getGroupUniqueIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGroupUniqueId<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroupUniqueIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGroupUniqueIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroupUniqueId<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroupUniqueIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGroupUniqueIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutGroupUniqueIdMutationKey() {
  return ['{groupUniqueId}', '/{groupUniqueId}', 'PUT'] as const
}

export function getPutGroupUniqueIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['put']>[0]
      options?: Parameters<ReturnType<typeof client>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupUniqueIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGroupUniqueId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client>['put']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['put']>[0]
          options?: Parameters<ReturnType<typeof client>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGroupUniqueIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchGroupUniqueIdMutationKey() {
  return ['{groupUniqueId}', '/{groupUniqueId}', 'PATCH'] as const
}

export function getPatchGroupUniqueIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['patch']>[0]
      options?: Parameters<ReturnType<typeof client>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGroupUniqueIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchGroupUniqueId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client>['patch']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['patch']>[0]
          options?: Parameters<ReturnType<typeof client>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchGroupUniqueIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
