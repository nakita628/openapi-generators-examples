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

export function getV1beta1Key() {
  return ['v1beta1'] as const
}

export function getV1beta1NameQueryKey(params: Parameters<typeof client.v1beta1>[0]) {
  return ['v1beta1', '/v1beta1/{name}', params] as const
}

export function getV1beta1NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1NameQueryKey>
  >({
    queryKey: getV1beta1NameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1beta1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1beta1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1beta1NameMutationKey() {
  return ['v1beta1', '/v1beta1/{name}', 'DELETE'] as const
}

export function getDeleteV1beta1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1beta1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1beta1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1beta1NameMutationKey() {
  return ['v1beta1', '/v1beta1/{name}', 'PATCH'] as const
}

export function getPatchV1beta1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1beta1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1beta1>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta1>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1beta1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1beta1NameOperationsQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{name}/operations', params, keyArgs] as const
}

export function getV1beta1NameOperationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['operations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1NameOperationsQueryKey>
  >({
    queryKey: getV1beta1NameOperationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1NameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1NameOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1NameOperationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1NameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1NameOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1NameOperationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1beta1ParentCatalogItemsQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['catalogItems']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/catalogItems', params, keyArgs] as const
}

export function getV1beta1ParentCatalogItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogItems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogItems']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['catalogItems']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogItems']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentCatalogItemsQueryKey>
  >({
    queryKey: getV1beta1ParentCatalogItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .catalogItems.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentCatalogItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogItems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogItems']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogItems']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentCatalogItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['catalogItems']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ParentCatalogItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentCatalogItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogItems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogItems']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogItems']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentCatalogItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['catalogItems']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ParentCatalogItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1beta1ParentCatalogItemsMutationKey() {
  return ['v1beta1', '/v1beta1/{parent}/catalogItems', 'POST'] as const
}

export function getPostV1beta1ParentCatalogItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogItems']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogItems']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1>['catalogItems']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['catalogItems']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ParentCatalogItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(params).catalogItems.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta1ParentCatalogItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogItems']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogItems']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1beta1>['catalogItems']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta1>['catalogItems']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1beta1ParentCatalogItemsMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1beta1ParentCatalogItemsImportMutationKey() {
  return ['v1beta1', '/v1beta1/{parent}/catalogItems:import', 'POST'] as const
}

export function getPostV1beta1ParentCatalogItemsImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogItems:import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogItems:import']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1>['catalogItems:import']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['catalogItems:import']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ParentCatalogItemsImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1beta1(params)
        ['catalogItems:import'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta1ParentCatalogItemsImport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogItems:import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogItems:import']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1beta1>['catalogItems:import']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta1>['catalogItems:import']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1beta1ParentCatalogItemsImportMutationOptions<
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

export function getV1beta1ParentCatalogsQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['catalogs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/catalogs', params, keyArgs] as const
}

export function getV1beta1ParentCatalogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['catalogs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentCatalogsQueryKey>
  >({
    queryKey: getV1beta1ParentCatalogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .catalogs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentCatalogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentCatalogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['catalogs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ParentCatalogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentCatalogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['catalogs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentCatalogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['catalogs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ParentCatalogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1beta1ParentPredictionApiKeyRegistrationsQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<
    ReturnType<typeof client.v1beta1>['predictionApiKeyRegistrations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/predictionApiKeyRegistrations', params, keyArgs] as const
}

export function getV1beta1ParentPredictionApiKeyRegistrationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['predictionApiKeyRegistrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['predictionApiKeyRegistrations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<
    ReturnType<typeof client.v1beta1>['predictionApiKeyRegistrations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1beta1>['predictionApiKeyRegistrations']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentPredictionApiKeyRegistrationsQueryKey>
  >({
    queryKey: getV1beta1ParentPredictionApiKeyRegistrationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .predictionApiKeyRegistrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentPredictionApiKeyRegistrations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['predictionApiKeyRegistrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['predictionApiKeyRegistrations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1beta1>['predictionApiKeyRegistrations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentPredictionApiKeyRegistrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1beta1>['predictionApiKeyRegistrations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ParentPredictionApiKeyRegistrationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentPredictionApiKeyRegistrations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['predictionApiKeyRegistrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['predictionApiKeyRegistrations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1beta1>['predictionApiKeyRegistrations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentPredictionApiKeyRegistrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1beta1>['predictionApiKeyRegistrations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ParentPredictionApiKeyRegistrationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1beta1ParentPredictionApiKeyRegistrationsMutationKey() {
  return ['v1beta1', '/v1beta1/{parent}/predictionApiKeyRegistrations', 'POST'] as const
}

export function getPostV1beta1ParentPredictionApiKeyRegistrationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['predictionApiKeyRegistrations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1beta1>['predictionApiKeyRegistrations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1beta1>['predictionApiKeyRegistrations']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1beta1>['predictionApiKeyRegistrations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ParentPredictionApiKeyRegistrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1beta1(params)
        .predictionApiKeyRegistrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta1ParentPredictionApiKeyRegistrations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['predictionApiKeyRegistrations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1beta1>['predictionApiKeyRegistrations']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1beta1>['predictionApiKeyRegistrations']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1beta1>['predictionApiKeyRegistrations']['post']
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
  const mutationDefaults = getPostV1beta1ParentPredictionApiKeyRegistrationsMutationOptions<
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

export function getV1beta1ParentUserEventsQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['userEvents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/userEvents', params, keyArgs] as const
}

export function getV1beta1ParentUserEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['userEvents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentUserEventsQueryKey>
  >({
    queryKey: getV1beta1ParentUserEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .userEvents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentUserEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentUserEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['userEvents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ParentUserEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentUserEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentUserEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['userEvents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ParentUserEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1beta1ParentUserEventsCollectQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['userEvents:collect']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/userEvents:collect', params, keyArgs] as const
}

export function getV1beta1ParentUserEventsCollectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents:collect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents:collect']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['userEvents:collect']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents:collect']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentUserEventsCollectQueryKey>
  >({
    queryKey: getV1beta1ParentUserEventsCollectQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        ['userEvents:collect'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1beta1ParentUserEventsCollect<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents:collect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents:collect']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents:collect']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentUserEventsCollectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['userEvents:collect']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1beta1ParentUserEventsCollectQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1beta1ParentUserEventsCollect<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents:collect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents:collect']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents:collect']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1beta1ParentUserEventsCollectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['userEvents:collect']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1beta1ParentUserEventsCollectQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1beta1ParentUserEventsImportMutationKey() {
  return ['v1beta1', '/v1beta1/{parent}/userEvents:import', 'POST'] as const
}

export function getPostV1beta1ParentUserEventsImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents:import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents:import']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1>['userEvents:import']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['userEvents:import']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ParentUserEventsImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(params)['userEvents:import'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta1ParentUserEventsImport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents:import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents:import']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1beta1>['userEvents:import']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta1>['userEvents:import']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1beta1ParentUserEventsImportMutationOptions<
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

export function getPostV1beta1ParentUserEventsPurgeMutationKey() {
  return ['v1beta1', '/v1beta1/{parent}/userEvents:purge', 'POST'] as const
}

export function getPostV1beta1ParentUserEventsPurgeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents:purge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents:purge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1>['userEvents:purge']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['userEvents:purge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ParentUserEventsPurgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(params)['userEvents:purge'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta1ParentUserEventsPurge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents:purge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents:purge']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1beta1>['userEvents:purge']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta1>['userEvents:purge']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1beta1ParentUserEventsPurgeMutationOptions<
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

export function getPostV1beta1ParentUserEventsRejoinMutationKey() {
  return ['v1beta1', '/v1beta1/{parent}/userEvents:rejoin', 'POST'] as const
}

export function getPostV1beta1ParentUserEventsRejoinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents:rejoin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents:rejoin']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1>['userEvents:rejoin']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['userEvents:rejoin']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ParentUserEventsRejoinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(params)['userEvents:rejoin'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta1ParentUserEventsRejoin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents:rejoin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents:rejoin']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1beta1>['userEvents:rejoin']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta1>['userEvents:rejoin']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1beta1ParentUserEventsRejoinMutationOptions<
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

export function getPostV1beta1ParentUserEventsWriteMutationKey() {
  return ['v1beta1', '/v1beta1/{parent}/userEvents:write', 'POST'] as const
}

export function getPostV1beta1ParentUserEventsWriteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents:write']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents:write']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1>['userEvents:write']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['userEvents:write']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ParentUserEventsWriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(params)['userEvents:write'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta1ParentUserEventsWrite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents:write']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta1>['userEvents:write']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1beta1>['userEvents:write']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta1>['userEvents:write']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1beta1ParentUserEventsWriteMutationOptions<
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
