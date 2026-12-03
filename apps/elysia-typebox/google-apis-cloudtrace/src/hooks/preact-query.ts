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

export function getV2beta1Key() {
  return ['v2beta1'] as const
}

export function getV2beta1NameQueryKey(params: Parameters<typeof client.v2beta1>[0]) {
  return ['v2beta1', '/v2beta1/{name}', params] as const
}

export function getV2beta1NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1NameQueryKey>
  >({
    queryKey: getV2beta1NameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2beta1(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2beta1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2beta1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV2beta1NameMutationKey() {
  return ['v2beta1', '/v2beta1/{name}', 'DELETE'] as const
}

export function getDeleteV2beta1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta1>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2beta1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2beta1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta1(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2beta1>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2beta1>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2beta1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV2beta1NameMutationKey() {
  return ['v2beta1', '/v2beta1/{name}', 'PATCH'] as const
}

export function getPatchV2beta1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta1>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2beta1>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta1>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2beta1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta1(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2beta1>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v2beta1>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2beta1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2beta1ParentTraceSinksQueryKey(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['traceSinks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/{parent}/traceSinks', params, keyArgs] as const
}

export function getV2beta1ParentTraceSinksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['traceSinks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['traceSinks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['traceSinks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta1>['traceSinks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1ParentTraceSinksQueryKey>
  >({
    queryKey: getV2beta1ParentTraceSinksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2beta1(params)
        .traceSinks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1ParentTraceSinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['traceSinks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['traceSinks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['traceSinks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1ParentTraceSinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1>['traceSinks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta1ParentTraceSinksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta1ParentTraceSinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['traceSinks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['traceSinks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['traceSinks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1ParentTraceSinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1>['traceSinks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta1ParentTraceSinksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2beta1ParentTraceSinksMutationKey() {
  return ['v2beta1', '/v2beta1/{parent}/traceSinks', 'POST'] as const
}

export function getPostV2beta1ParentTraceSinksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['traceSinks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta1>['traceSinks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2beta1>['traceSinks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta1>['traceSinks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2beta1ParentTraceSinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta1(params).traceSinks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2beta1ParentTraceSinks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['traceSinks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['traceSinks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2beta1>['traceSinks']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2beta1>['traceSinks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2beta1ParentTraceSinksMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
