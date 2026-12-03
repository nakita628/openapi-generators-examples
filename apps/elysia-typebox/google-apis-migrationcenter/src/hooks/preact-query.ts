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

export function getV1alpha1Key() {
  return ['v1alpha1'] as const
}

export function getV1alpha1NameQueryKey(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{name}', params, keyArgs] as const
}

export function getV1alpha1NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1alpha1NameQueryKey>
  >({
    queryKey: getV1alpha1NameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1alpha1(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1alpha1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1alpha1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1alpha1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1alpha1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1alpha1NameMutationKey() {
  return ['v1alpha1', '/v1alpha1/{name}', 'DELETE'] as const
}

export function getDeleteV1alpha1NameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1alpha1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1alpha1Name<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1alpha1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1alpha1NameMutationKey() {
  return ['v1alpha1', '/v1alpha1/{name}', 'PATCH'] as const
}

export function getPatchV1alpha1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha1>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1alpha1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1alpha1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1alpha1>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1alpha1>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1alpha1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1alpha1NameLocationsQueryKey(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['locations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{name}/locations', params, keyArgs] as const
}

export function getV1alpha1NameLocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['locations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['locations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1alpha1NameLocationsQueryKey>
  >({
    queryKey: getV1alpha1NameLocationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1alpha1(params)
        .locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1alpha1NameLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['locations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1NameLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1alpha1NameLocationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1alpha1NameLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['locations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1NameLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1alpha1NameLocationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1alpha1NameOperationsQueryKey(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{name}/operations', params, keyArgs] as const
}

export function getV1alpha1NameOperationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['operations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['operations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1alpha1NameOperationsQueryKey>
  >({
    queryKey: getV1alpha1NameOperationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1alpha1(params)
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1alpha1NameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1NameOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1alpha1NameOperationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1alpha1NameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1NameOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1alpha1NameOperationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1alpha1ParentAssetsQueryKey(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['assets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{parent}/assets', params, keyArgs] as const
}

export function getV1alpha1ParentAssetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['assets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['assets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1alpha1ParentAssetsQueryKey>
  >({
    queryKey: getV1alpha1ParentAssetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1alpha1(params)
        .assets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1alpha1ParentAssets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['assets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1ParentAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1alpha1ParentAssetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1alpha1ParentAssets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['assets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1ParentAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1alpha1ParentAssetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1alpha1ParentAssetsAggregateValuesMutationKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/assets:aggregateValues', 'POST'] as const
}

export function getPostV1alpha1ParentAssetsAggregateValuesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1alpha1>['assets:aggregateValues']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['assets:aggregateValues']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha1>['assets:aggregateValues']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['assets:aggregateValues']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1ParentAssetsAggregateValuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1alpha1(params)
        ['assets:aggregateValues'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1ParentAssetsAggregateValues<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1alpha1>['assets:aggregateValues']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['assets:aggregateValues']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1alpha1>['assets:aggregateValues']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1alpha1>['assets:aggregateValues']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1alpha1ParentAssetsAggregateValuesMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1alpha1ParentAssetsBatchDeleteMutationKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/assets:batchDelete', 'POST'] as const
}

export function getPostV1alpha1ParentAssetsBatchDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['assets:batchDelete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['assets:batchDelete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha1>['assets:batchDelete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['assets:batchDelete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1ParentAssetsBatchDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1alpha1(params)
        ['assets:batchDelete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1ParentAssetsBatchDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['assets:batchDelete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['assets:batchDelete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1alpha1>['assets:batchDelete']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1alpha1>['assets:batchDelete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1alpha1ParentAssetsBatchDeleteMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1alpha1ParentAssetsBatchUpdateMutationKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/assets:batchUpdate', 'POST'] as const
}

export function getPostV1alpha1ParentAssetsBatchUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['assets:batchUpdate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['assets:batchUpdate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha1>['assets:batchUpdate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['assets:batchUpdate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1ParentAssetsBatchUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1alpha1(params)
        ['assets:batchUpdate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1ParentAssetsBatchUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['assets:batchUpdate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['assets:batchUpdate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1alpha1>['assets:batchUpdate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1alpha1>['assets:batchUpdate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1alpha1ParentAssetsBatchUpdateMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1alpha1ParentAssetsReportAssetFramesMutationKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/assets:reportAssetFrames', 'POST'] as const
}

export function getPostV1alpha1ParentAssetsReportAssetFramesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1alpha1>['assets:reportAssetFrames']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['assets:reportAssetFrames']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha1>['assets:reportAssetFrames']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1alpha1>['assets:reportAssetFrames']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1ParentAssetsReportAssetFramesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1alpha1(params)
        ['assets:reportAssetFrames'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1ParentAssetsReportAssetFrames<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1alpha1>['assets:reportAssetFrames']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1alpha1>['assets:reportAssetFrames']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1alpha1>['assets:reportAssetFrames']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1alpha1>['assets:reportAssetFrames']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1alpha1ParentAssetsReportAssetFramesMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1alpha1ParentGroupsQueryKey(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{parent}/groups', params, keyArgs] as const
}

export function getV1alpha1ParentGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1alpha1ParentGroupsQueryKey>
  >({
    queryKey: getV1alpha1ParentGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1alpha1(params)
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1alpha1ParentGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1ParentGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1alpha1ParentGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1alpha1ParentGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1ParentGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1alpha1ParentGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1alpha1ParentGroupsMutationKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/groups', 'POST'] as const
}

export function getPostV1alpha1ParentGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha1>['groups']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1ParentGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1(params).groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1ParentGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['groups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1alpha1>['groups']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1alpha1>['groups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1alpha1ParentGroupsMutationOptions<TError, TOnMutateResult>(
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

export function getV1alpha1ParentImportDataFilesQueryKey(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['importDataFiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{parent}/importDataFiles', params, keyArgs] as const
}

export function getV1alpha1ParentImportDataFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['importDataFiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['importDataFiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['importDataFiles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['importDataFiles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1alpha1ParentImportDataFilesQueryKey>
  >({
    queryKey: getV1alpha1ParentImportDataFilesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1alpha1(params)
        .importDataFiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1alpha1ParentImportDataFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['importDataFiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['importDataFiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['importDataFiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1ParentImportDataFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['importDataFiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1alpha1ParentImportDataFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1alpha1ParentImportDataFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['importDataFiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['importDataFiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['importDataFiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1ParentImportDataFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['importDataFiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1alpha1ParentImportDataFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1alpha1ParentImportDataFilesMutationKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/importDataFiles', 'POST'] as const
}

export function getPostV1alpha1ParentImportDataFilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['importDataFiles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['importDataFiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha1>['importDataFiles']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['importDataFiles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1ParentImportDataFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1(params).importDataFiles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1ParentImportDataFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['importDataFiles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['importDataFiles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1alpha1>['importDataFiles']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1alpha1>['importDataFiles']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1alpha1ParentImportDataFilesMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1alpha1ParentImportJobsQueryKey(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['importJobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{parent}/importJobs', params, keyArgs] as const
}

export function getV1alpha1ParentImportJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['importJobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['importJobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['importJobs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['importJobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1alpha1ParentImportJobsQueryKey>
  >({
    queryKey: getV1alpha1ParentImportJobsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1alpha1(params)
        .importJobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1alpha1ParentImportJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['importJobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['importJobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['importJobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1ParentImportJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['importJobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1alpha1ParentImportJobsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1alpha1ParentImportJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['importJobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['importJobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['importJobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1ParentImportJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['importJobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1alpha1ParentImportJobsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1alpha1ParentImportJobsMutationKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/importJobs', 'POST'] as const
}

export function getPostV1alpha1ParentImportJobsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['importJobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['importJobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha1>['importJobs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['importJobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1ParentImportJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1(params).importJobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1ParentImportJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['importJobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['importJobs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1alpha1>['importJobs']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1alpha1>['importJobs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1alpha1ParentImportJobsMutationOptions<TError, TOnMutateResult>(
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

export function getV1alpha1ParentPreferenceSetsQueryKey(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['preferenceSets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{parent}/preferenceSets', params, keyArgs] as const
}

export function getV1alpha1ParentPreferenceSetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['preferenceSets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['preferenceSets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['preferenceSets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['preferenceSets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1alpha1ParentPreferenceSetsQueryKey>
  >({
    queryKey: getV1alpha1ParentPreferenceSetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1alpha1(params)
        .preferenceSets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1alpha1ParentPreferenceSets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['preferenceSets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['preferenceSets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['preferenceSets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1ParentPreferenceSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['preferenceSets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1alpha1ParentPreferenceSetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1alpha1ParentPreferenceSets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['preferenceSets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['preferenceSets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['preferenceSets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1ParentPreferenceSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['preferenceSets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1alpha1ParentPreferenceSetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1alpha1ParentPreferenceSetsMutationKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/preferenceSets', 'POST'] as const
}

export function getPostV1alpha1ParentPreferenceSetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['preferenceSets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['preferenceSets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha1>['preferenceSets']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['preferenceSets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1ParentPreferenceSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1(params).preferenceSets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1ParentPreferenceSets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['preferenceSets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['preferenceSets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1alpha1>['preferenceSets']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1alpha1>['preferenceSets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1alpha1ParentPreferenceSetsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1alpha1ParentReportConfigsQueryKey(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['reportConfigs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{parent}/reportConfigs', params, keyArgs] as const
}

export function getV1alpha1ParentReportConfigsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['reportConfigs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['reportConfigs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['reportConfigs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['reportConfigs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1alpha1ParentReportConfigsQueryKey>
  >({
    queryKey: getV1alpha1ParentReportConfigsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1alpha1(params)
        .reportConfigs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1alpha1ParentReportConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['reportConfigs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['reportConfigs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['reportConfigs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1ParentReportConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['reportConfigs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1alpha1ParentReportConfigsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1alpha1ParentReportConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['reportConfigs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['reportConfigs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['reportConfigs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1ParentReportConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['reportConfigs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1alpha1ParentReportConfigsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1alpha1ParentReportConfigsMutationKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/reportConfigs', 'POST'] as const
}

export function getPostV1alpha1ParentReportConfigsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['reportConfigs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['reportConfigs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha1>['reportConfigs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['reportConfigs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1ParentReportConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1(params).reportConfigs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1ParentReportConfigs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['reportConfigs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['reportConfigs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1alpha1>['reportConfigs']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1alpha1>['reportConfigs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1alpha1ParentReportConfigsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1alpha1ParentReportsQueryKey(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['reports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{parent}/reports', params, keyArgs] as const
}

export function getV1alpha1ParentReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['reports']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['reports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1alpha1ParentReportsQueryKey>
  >({
    queryKey: getV1alpha1ParentReportsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1alpha1(params)
        .reports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1alpha1ParentReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1ParentReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1alpha1ParentReportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1alpha1ParentReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1ParentReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1alpha1ParentReportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1alpha1ParentReportsMutationKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/reports', 'POST'] as const
}

export function getPostV1alpha1ParentReportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['reports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['reports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha1>['reports']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['reports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1ParentReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1(params).reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1ParentReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['reports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['reports']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1alpha1>['reports']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1alpha1>['reports']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1alpha1ParentReportsMutationOptions<TError, TOnMutateResult>(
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

export function getV1alpha1ParentSourcesQueryKey(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['sources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{parent}/sources', params, keyArgs] as const
}

export function getV1alpha1ParentSourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['sources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['sources']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['sources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1alpha1ParentSourcesQueryKey>
  >({
    queryKey: getV1alpha1ParentSourcesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1alpha1(params)
        .sources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1alpha1ParentSources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['sources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['sources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1ParentSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['sources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1alpha1ParentSourcesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1alpha1ParentSources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['sources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['sources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1ParentSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['sources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1alpha1ParentSourcesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1alpha1ParentSourcesMutationKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/sources', 'POST'] as const
}

export function getPostV1alpha1ParentSourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['sources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['sources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha1>['sources']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['sources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1ParentSourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1(params).sources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1ParentSources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['sources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['sources']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1alpha1>['sources']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1alpha1>['sources']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1alpha1ParentSourcesMutationOptions<TError, TOnMutateResult>(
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
