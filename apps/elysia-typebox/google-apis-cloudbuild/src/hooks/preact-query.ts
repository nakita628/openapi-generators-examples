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

export function getV1alpha2Key() {
  return ['v1alpha2'] as const
}

export function getV1alpha2NameQueryKey(params: Parameters<typeof client.v1alpha2>[0]) {
  return ['v1alpha2', '/v1alpha2/{name}', params] as const
}

export function getV1alpha2NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1alpha2>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha2>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1alpha2NameQueryKey>
  >({
    queryKey: getV1alpha2NameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1alpha2(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1alpha2Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1alpha2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha2NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1alpha2NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1alpha2Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1alpha2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha2NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1alpha2NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1alpha2NameMutationKey() {
  return ['v1alpha2', '/v1alpha2/{name}', 'DELETE'] as const
}

export function getDeleteV1alpha2NameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1alpha2>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha2>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1alpha2NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha2(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1alpha2Name<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1alpha2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1alpha2>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1alpha2>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1alpha2NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1alpha2NameMutationKey() {
  return ['v1alpha2', '/v1alpha2/{name}', 'PATCH'] as const
}

export function getPatchV1alpha2NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha2>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha2>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1alpha2NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha2(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1alpha2Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1alpha2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1alpha2>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1alpha2>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1alpha2NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1alpha2ParentWorkerPoolsQueryKey(
  params: Parameters<typeof client.v1alpha2>[0],
) {
  return ['v1alpha2', '/v1alpha2/{parent}/workerPools', params] as const
}

export function getV1alpha2ParentWorkerPoolsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['workerPools']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['workerPools']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha2>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha2>['workerPools']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['workerPools']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1alpha2ParentWorkerPoolsQueryKey>
  >({
    queryKey: getV1alpha2ParentWorkerPoolsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1alpha2(params)
        .workerPools.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1alpha2ParentWorkerPools<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['workerPools']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['workerPools']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['workerPools']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha2ParentWorkerPoolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha2>['workerPools']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1alpha2ParentWorkerPoolsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1alpha2ParentWorkerPools<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['workerPools']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['workerPools']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['workerPools']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha2ParentWorkerPoolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha2>['workerPools']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1alpha2ParentWorkerPoolsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1alpha2ParentWorkerPoolsMutationKey() {
  return ['v1alpha2', '/v1alpha2/{parent}/workerPools', 'POST'] as const
}

export function getPostV1alpha2ParentWorkerPoolsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['workerPools']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['workerPools']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha2>['workerPools']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha2>['workerPools']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha2ParentWorkerPoolsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha2(params).workerPools.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha2ParentWorkerPools<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['workerPools']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1alpha2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['workerPools']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1alpha2>['workerPools']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1alpha2>['workerPools']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1alpha2ParentWorkerPoolsMutationOptions<TError, TOnMutateResult>(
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
