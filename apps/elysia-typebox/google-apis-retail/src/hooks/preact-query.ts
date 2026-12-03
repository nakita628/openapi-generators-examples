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

export function getV2alphaKey() {
  return ['v2alpha'] as const
}

export function getV2alphaNameQueryKey(params: Parameters<typeof client.v2alpha>[0]) {
  return ['v2alpha', '/v2alpha/{name}', params] as const
}

export function getV2alphaNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2alpha>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: Parameters<ReturnType<typeof client.v2alpha>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2alpha>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2alphaNameQueryKey>
  >({
    queryKey: getV2alphaNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2alpha(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2alphaName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2alpha>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2alphaNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2alpha>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2alphaNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2alphaName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2alpha>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2alphaNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2alpha>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2alphaNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2alphaNameMutationKey() {
  return ['v2alpha', '/v2alpha/{name}', 'POST'] as const
}

export function getPostV2alphaNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2alpha>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2alpha>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2alpha>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2alpha>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2alpha>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2alphaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2alpha(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2alphaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2alpha>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2alpha>['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2alpha>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2alphaNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2alphaNameMutationKey() {
  return ['v2alpha', '/v2alpha/{name}', 'DELETE'] as const
}

export function getDeleteV2alphaNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2alpha>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2alpha>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2alpha>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2alpha>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2alpha>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2alphaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2alpha(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2alphaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2alpha>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2alpha>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2alpha>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2alphaNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV2alphaNameMutationKey() {
  return ['v2alpha', '/v2alpha/{name}', 'PATCH'] as const
}

export function getPatchV2alphaNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2alpha>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2alpha>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2alpha>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2alpha>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2alpha>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2alphaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2alpha(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2alphaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2alpha>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2alpha>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v2alpha>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2alphaNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2alphaNameOperationsQueryKey(
  params: Parameters<typeof client.v2alpha>[0],
  options?: Parameters<ReturnType<typeof client.v2alpha>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2alpha', '/v2alpha/{name}/operations', params, keyArgs] as const
}

export function getV2alphaNameOperationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: Parameters<ReturnType<typeof client.v2alpha>['operations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2alpha>['operations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2alphaNameOperationsQueryKey>
  >({
    queryKey: getV2alphaNameOperationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2alpha(params)
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2alphaNameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2alphaNameOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2alpha>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2alphaNameOperationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2alphaNameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2alphaNameOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2alpha>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2alphaNameOperationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2alphaParentCatalogsQueryKey(
  params: Parameters<typeof client.v2alpha>[0],
  options?: Parameters<ReturnType<typeof client.v2alpha>['catalogs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2alpha', '/v2alpha/{parent}/catalogs', params, keyArgs] as const
}

export function getV2alphaParentCatalogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['catalogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['catalogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: Parameters<ReturnType<typeof client.v2alpha>['catalogs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2alpha>['catalogs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2alphaParentCatalogsQueryKey>
  >({
    queryKey: getV2alphaParentCatalogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2alpha(params)
        .catalogs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2alphaParentCatalogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['catalogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['catalogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['catalogs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2alphaParentCatalogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2alpha>['catalogs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2alphaParentCatalogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2alphaParentCatalogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['catalogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['catalogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['catalogs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2alphaParentCatalogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2alpha>['catalogs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2alphaParentCatalogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2alphaParentCompletionDataImportMutationKey() {
  return ['v2alpha', '/v2alpha/{parent}/completionData:import', 'POST'] as const
}

export function getPostV2alphaParentCompletionDataImportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2alpha>['completionData:import']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2alpha>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2alpha>['completionData:import']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2alpha>['completionData:import']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2alpha>['completionData:import']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2alphaParentCompletionDataImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v2alpha(params)
        ['completionData:import'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2alphaParentCompletionDataImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2alpha>['completionData:import']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['completionData:import']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2alpha>['completionData:import']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2alpha>['completionData:import']['post']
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
  const mutationDefaults = getPostV2alphaParentCompletionDataImportMutationOptions<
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

export function getV2alphaParentControlsQueryKey(
  params: Parameters<typeof client.v2alpha>[0],
  options?: Parameters<ReturnType<typeof client.v2alpha>['controls']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2alpha', '/v2alpha/{parent}/controls', params, keyArgs] as const
}

export function getV2alphaParentControlsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['controls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['controls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: Parameters<ReturnType<typeof client.v2alpha>['controls']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2alpha>['controls']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2alphaParentControlsQueryKey>
  >({
    queryKey: getV2alphaParentControlsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2alpha(params)
        .controls.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2alphaParentControls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['controls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['controls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['controls']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2alphaParentControlsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2alpha>['controls']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2alphaParentControlsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2alphaParentControls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['controls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['controls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['controls']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2alphaParentControlsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2alpha>['controls']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2alphaParentControlsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2alphaParentControlsMutationKey() {
  return ['v2alpha', '/v2alpha/{parent}/controls', 'POST'] as const
}

export function getPostV2alphaParentControlsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['controls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2alpha>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2alpha>['controls']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2alpha>['controls']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2alpha>['controls']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2alphaParentControlsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2alpha(params).controls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2alphaParentControls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['controls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['controls']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2alpha>['controls']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2alpha>['controls']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2alphaParentControlsMutationOptions<TError, TOnMutateResult>(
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

export function getV2alphaParentMerchantCenterAccountLinksQueryKey(
  params: Parameters<typeof client.v2alpha>[0],
) {
  return ['v2alpha', '/v2alpha/{parent}/merchantCenterAccountLinks', params] as const
}

export function getV2alphaParentMerchantCenterAccountLinksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['merchantCenterAccountLinks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2alpha>['merchantCenterAccountLinks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: Parameters<ReturnType<typeof client.v2alpha>['merchantCenterAccountLinks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2alpha>['merchantCenterAccountLinks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2alphaParentMerchantCenterAccountLinksQueryKey>
  >({
    queryKey: getV2alphaParentMerchantCenterAccountLinksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2alpha(params)
        .merchantCenterAccountLinks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2alphaParentMerchantCenterAccountLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['merchantCenterAccountLinks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2alpha>['merchantCenterAccountLinks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2alpha>['merchantCenterAccountLinks']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2alphaParentMerchantCenterAccountLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2alpha>['merchantCenterAccountLinks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2alphaParentMerchantCenterAccountLinksQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2alphaParentMerchantCenterAccountLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['merchantCenterAccountLinks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2alpha>['merchantCenterAccountLinks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2alpha>['merchantCenterAccountLinks']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2alphaParentMerchantCenterAccountLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2alpha>['merchantCenterAccountLinks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2alphaParentMerchantCenterAccountLinksQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2alphaParentModelsQueryKey(
  params: Parameters<typeof client.v2alpha>[0],
  options?: Parameters<ReturnType<typeof client.v2alpha>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2alpha', '/v2alpha/{parent}/models', params, keyArgs] as const
}

export function getV2alphaParentModelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: Parameters<ReturnType<typeof client.v2alpha>['models']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2alpha>['models']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2alphaParentModelsQueryKey>
  >({
    queryKey: getV2alphaParentModelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2alpha(params)
        .models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2alphaParentModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['models']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2alphaParentModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2alpha>['models']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2alphaParentModelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2alphaParentModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['models']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2alphaParentModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2alpha>['models']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2alphaParentModelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2alphaParentModelsMutationKey() {
  return ['v2alpha', '/v2alpha/{parent}/models', 'POST'] as const
}

export function getPostV2alphaParentModelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['models']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2alpha>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2alpha>['models']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2alpha>['models']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2alpha>['models']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2alphaParentModelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2alpha(params).models.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2alphaParentModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['models']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['models']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2alpha>['models']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2alpha>['models']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2alphaParentModelsMutationOptions<TError, TOnMutateResult>(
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

export function getV2alphaParentProductsQueryKey(
  params: Parameters<typeof client.v2alpha>[0],
  options?: Parameters<ReturnType<typeof client.v2alpha>['products']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2alpha', '/v2alpha/{parent}/products', params, keyArgs] as const
}

export function getV2alphaParentProductsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: Parameters<ReturnType<typeof client.v2alpha>['products']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2alphaParentProductsQueryKey>
  >({
    queryKey: getV2alphaParentProductsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2alpha(params)
        .products.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2alphaParentProducts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2alphaParentProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2alpha>['products']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2alphaParentProductsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2alphaParentProducts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2alphaParentProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2alpha>['products']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2alphaParentProductsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2alphaParentProductsMutationKey() {
  return ['v2alpha', '/v2alpha/{parent}/products', 'POST'] as const
}

export function getPostV2alphaParentProductsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2alpha>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2alpha>['products']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2alpha>['products']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2alphaParentProductsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2alpha(params).products.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2alphaParentProducts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2alpha>['products']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2alpha>['products']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2alphaParentProductsMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2alphaParentProductsImportMutationKey() {
  return ['v2alpha', '/v2alpha/{parent}/products:import', 'POST'] as const
}

export function getPostV2alphaParentProductsImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products:import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2alpha>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products:import']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2alpha>['products:import']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2alpha>['products:import']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2alphaParentProductsImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2alpha(params)['products:import'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2alphaParentProductsImport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products:import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products:import']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2alpha>['products:import']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2alpha>['products:import']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2alphaParentProductsImportMutationOptions<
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

export function getPostV2alphaParentProductsPurgeMutationKey() {
  return ['v2alpha', '/v2alpha/{parent}/products:purge', 'POST'] as const
}

export function getPostV2alphaParentProductsPurgeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products:purge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2alpha>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products:purge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2alpha>['products:purge']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2alpha>['products:purge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2alphaParentProductsPurgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2alpha(params)['products:purge'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2alphaParentProductsPurge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products:purge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products:purge']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2alpha>['products:purge']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2alpha>['products:purge']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2alphaParentProductsPurgeMutationOptions<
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

export function getV2alphaParentServingConfigsQueryKey(
  params: Parameters<typeof client.v2alpha>[0],
  options?: Parameters<ReturnType<typeof client.v2alpha>['servingConfigs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2alpha', '/v2alpha/{parent}/servingConfigs', params, keyArgs] as const
}

export function getV2alphaParentServingConfigsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['servingConfigs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['servingConfigs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: Parameters<ReturnType<typeof client.v2alpha>['servingConfigs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2alpha>['servingConfigs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2alphaParentServingConfigsQueryKey>
  >({
    queryKey: getV2alphaParentServingConfigsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2alpha(params)
        .servingConfigs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2alphaParentServingConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['servingConfigs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['servingConfigs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['servingConfigs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2alphaParentServingConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2alpha>['servingConfigs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2alphaParentServingConfigsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2alphaParentServingConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['servingConfigs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['servingConfigs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['servingConfigs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2alphaParentServingConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2alpha>['servingConfigs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2alphaParentServingConfigsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2alphaParentServingConfigsMutationKey() {
  return ['v2alpha', '/v2alpha/{parent}/servingConfigs', 'POST'] as const
}

export function getPostV2alphaParentServingConfigsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['servingConfigs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2alpha>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2alpha>['servingConfigs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2alpha>['servingConfigs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2alpha>['servingConfigs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2alphaParentServingConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2alpha(params).servingConfigs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2alphaParentServingConfigs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['servingConfigs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['servingConfigs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2alpha>['servingConfigs']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2alpha>['servingConfigs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2alphaParentServingConfigsMutationOptions<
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

export function getV2alphaParentUserEventsCollectQueryKey(
  params: Parameters<typeof client.v2alpha>[0],
  options?: Parameters<ReturnType<typeof client.v2alpha>['userEvents:collect']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2alpha', '/v2alpha/{parent}/userEvents:collect', params, keyArgs] as const
}

export function getV2alphaParentUserEventsCollectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:collect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:collect']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: Parameters<ReturnType<typeof client.v2alpha>['userEvents:collect']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:collect']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2alphaParentUserEventsCollectQueryKey>
  >({
    queryKey: getV2alphaParentUserEventsCollectQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2alpha(params)
        ['userEvents:collect'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2alphaParentUserEventsCollect<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:collect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:collect']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:collect']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2alphaParentUserEventsCollectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2alpha>['userEvents:collect']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2alphaParentUserEventsCollectQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2alphaParentUserEventsCollect<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:collect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:collect']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:collect']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2alphaParentUserEventsCollectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2alpha>['userEvents:collect']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2alphaParentUserEventsCollectQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2alphaParentUserEventsImportMutationKey() {
  return ['v2alpha', '/v2alpha/{parent}/userEvents:import', 'POST'] as const
}

export function getPostV2alphaParentUserEventsImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2alpha>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:import']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2alpha>['userEvents:import']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2alpha>['userEvents:import']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2alphaParentUserEventsImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2alpha(params)['userEvents:import'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2alphaParentUserEventsImport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:import']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2alpha>['userEvents:import']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2alpha>['userEvents:import']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2alphaParentUserEventsImportMutationOptions<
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

export function getPostV2alphaParentUserEventsPurgeMutationKey() {
  return ['v2alpha', '/v2alpha/{parent}/userEvents:purge', 'POST'] as const
}

export function getPostV2alphaParentUserEventsPurgeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:purge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2alpha>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:purge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2alpha>['userEvents:purge']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2alpha>['userEvents:purge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2alphaParentUserEventsPurgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2alpha(params)['userEvents:purge'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2alphaParentUserEventsPurge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:purge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:purge']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2alpha>['userEvents:purge']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2alpha>['userEvents:purge']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2alphaParentUserEventsPurgeMutationOptions<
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

export function getPostV2alphaParentUserEventsRejoinMutationKey() {
  return ['v2alpha', '/v2alpha/{parent}/userEvents:rejoin', 'POST'] as const
}

export function getPostV2alphaParentUserEventsRejoinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:rejoin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2alpha>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:rejoin']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2alpha>['userEvents:rejoin']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2alpha>['userEvents:rejoin']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2alphaParentUserEventsRejoinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2alpha(params)['userEvents:rejoin'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2alphaParentUserEventsRejoin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:rejoin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:rejoin']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2alpha>['userEvents:rejoin']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2alpha>['userEvents:rejoin']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2alphaParentUserEventsRejoinMutationOptions<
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

export function getPostV2alphaParentUserEventsWriteMutationKey() {
  return ['v2alpha', '/v2alpha/{parent}/userEvents:write', 'POST'] as const
}

export function getPostV2alphaParentUserEventsWriteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:write']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2alpha>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:write']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2alpha>['userEvents:write']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2alpha>['userEvents:write']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2alphaParentUserEventsWriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2alpha(params)['userEvents:write'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2alphaParentUserEventsWrite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:write']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:write']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2alpha>['userEvents:write']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2alpha>['userEvents:write']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2alphaParentUserEventsWriteMutationOptions<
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
