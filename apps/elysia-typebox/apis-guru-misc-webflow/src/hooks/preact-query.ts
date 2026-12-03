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

export function getAppClientsKey() {
  return ['appClients'] as const
}

export function getAssetsKey() {
  return ['assets'] as const
}

export function getDatasetsKey() {
  return ['datasets'] as const
}

export function getDeploymentEnvironmentsKey() {
  return ['deploymentEnvironments'] as const
}

export function getDocumentsKey() {
  return ['documents'] as const
}

export function getLogsKey() {
  return ['logs'] as const
}

export function getModelsKey() {
  return ['models'] as const
}

export function getOrganizationsKey() {
  return ['organizations'] as const
}

export function getPaymentMethodsKey() {
  return ['paymentMethods'] as const
}

export function getPlansKey() {
  return ['plans'] as const
}

export function getPredictionsKey() {
  return ['predictions'] as const
}

export function getProfilesKey() {
  return ['profiles'] as const
}

export function getSecretsKey() {
  return ['secrets'] as const
}

export function getSignupKey() {
  return ['signup'] as const
}

export function getTransitionsKey() {
  return ['transitions'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getWorkflowsKey() {
  return ['workflows'] as const
}

export function getAppClientsQueryKey(options?: Parameters<typeof client.appClients.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appClients', '/appClients', keyArgs] as const
}

export function getAppClientsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.appClients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.appClients.get>>['error'], null>,
>(options?: Parameters<typeof client.appClients.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.appClients.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppClientsQueryKey>
  >({
    queryKey: getAppClientsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.appClients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppClients<
  TData = Extract<Awaited<ReturnType<typeof client.appClients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.appClients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.appClients.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAppClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.appClients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAppClientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppClients<
  TData = Extract<Awaited<ReturnType<typeof client.appClients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.appClients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.appClients.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAppClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.appClients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAppClientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAppClientsMutationKey() {
  return ['appClients', '/appClients', 'POST'] as const
}

export function getPostAppClientsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.appClients.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.appClients.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.appClients.post>[0]
      options: Parameters<typeof client.appClients.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppClientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.appClients.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppClients<
  TError = Exclude<Awaited<ReturnType<typeof client.appClients.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.appClients.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.appClients.post>[0]
          options: Parameters<typeof client.appClients.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppClientsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOptionsAppClientsMutationKey() {
  return ['appClients', '/appClients', 'OPTIONS'] as const
}

export function getOptionsAppClientsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.appClients.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.appClients.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.appClients.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAppClientsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.appClients.options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsAppClients<
  TError = Exclude<Awaited<ReturnType<typeof client.appClients.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.appClients.options>>, { error: null }>['data'],
        TError,
        { options?: Parameters<typeof client.appClients.options>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsAppClientsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAppClientsAppClientIdMutationKey() {
  return ['appClients', '/appClients/{appClientId}', 'DELETE'] as const
}

export function getDeleteAppClientsAppClientIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.appClients>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.appClients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.appClients>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.appClients>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.appClients>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppClientsAppClientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.appClients(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppClientsAppClientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.appClients>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.appClients>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.appClients>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.appClients>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.appClients>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppClientsAppClientIdMutationOptions<TError, TOnMutateResult>(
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

export function getOptionsAppClientsAppClientIdMutationKey() {
  return ['appClients', '/appClients/{appClientId}', 'OPTIONS'] as const
}

export function getOptionsAppClientsAppClientIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.appClients>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.appClients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.appClients>['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.appClients>['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAppClientsAppClientIdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.appClients(params).options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsAppClientsAppClientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.appClients>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.appClients>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.appClients>['options']>>,
          { error: null }
        >['data'],
        TError,
        { options?: Parameters<ReturnType<typeof client.appClients>['options']>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsAppClientsAppClientIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchAppClientsAppClientIdMutationKey() {
  return ['appClients', '/appClients/{appClientId}', 'PATCH'] as const
}

export function getPatchAppClientsAppClientIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.appClients>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.appClients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.appClients>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.appClients>['patch']>[0]
      options: Parameters<ReturnType<typeof client.appClients>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAppClientsAppClientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.appClients(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAppClientsAppClientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.appClients>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.appClients>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.appClients>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.appClients>['patch']>[0]
          options: Parameters<ReturnType<typeof client.appClients>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAppClientsAppClientIdMutationOptions<TError, TOnMutateResult>(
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

export function getAssetsQueryKey(options?: Parameters<typeof client.assets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets', keyArgs] as const
}

export function getAssetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assets.get>>['error'], null>,
>(options?: Parameters<typeof client.assets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsQueryKey>
  >({
    queryKey: getAssetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.assets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAssets<
  TData = Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.assets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAssetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAssets<
  TData = Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.assets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAssetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAssetsMutationKey() {
  return ['assets', '/assets', 'POST'] as const
}

export function getPostAssetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.assets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.assets.post>[0]
      options: Parameters<typeof client.assets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.assets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.assets.post>[0]
          options: Parameters<typeof client.assets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAssetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOptionsAssetsMutationKey() {
  return ['assets', '/assets', 'OPTIONS'] as const
}

export function getOptionsAssetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.assets.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.assets.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAssetsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.assets.options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.assets.options>>, { error: null }>['data'],
        TError,
        { options?: Parameters<typeof client.assets.options>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsAssetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAssetsAssetIdQueryKey(params: Parameters<typeof client.assets>[0]) {
  return ['assets', '/assets/{assetId}', params] as const
}

export function getAssetsAssetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsAssetIdQueryKey>
  >({
    queryKey: getAssetsAssetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAssetsAssetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsAssetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAssetsAssetIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAssetsAssetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsAssetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAssetsAssetIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteAssetsAssetIdMutationKey() {
  return ['assets', '/assets/{assetId}', 'DELETE'] as const
}

export function getDeleteAssetsAssetIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.assets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.assets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAssetsAssetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAssetsAssetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.assets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.assets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAssetsAssetIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOptionsAssetsAssetIdMutationKey() {
  return ['assets', '/assets/{assetId}', 'OPTIONS'] as const
}

export function getOptionsAssetsAssetIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['options']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets>['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.assets>['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAssetsAssetIdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.assets(params).options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsAssetsAssetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['options']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['options']>>,
          { error: null }
        >['data'],
        TError,
        { options?: Parameters<ReturnType<typeof client.assets>['options']>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsAssetsAssetIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAssetsAssetIdMutationKey() {
  return ['assets', '/assets/{assetId}', 'PATCH'] as const
}

export function getPatchAssetsAssetIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.assets>['patch']>[0]
      options: Parameters<ReturnType<typeof client.assets>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAssetsAssetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAssetsAssetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.assets>['patch']>[0]
          options: Parameters<ReturnType<typeof client.assets>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAssetsAssetIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDatasetsQueryKey(options?: Parameters<typeof client.datasets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datasets', '/datasets', keyArgs] as const
}

export function getDatasetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.datasets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datasets.get>>['error'], null>,
>(options?: Parameters<typeof client.datasets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.datasets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDatasetsQueryKey>
  >({
    queryKey: getDatasetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.datasets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDatasets<
  TData = Extract<Awaited<ReturnType<typeof client.datasets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datasets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.datasets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.datasets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDatasetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDatasets<
  TData = Extract<Awaited<ReturnType<typeof client.datasets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datasets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.datasets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.datasets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDatasetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDatasetsMutationKey() {
  return ['datasets', '/datasets', 'POST'] as const
}

export function getPostDatasetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.datasets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.datasets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.datasets.post>[0]
      options: Parameters<typeof client.datasets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatasetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatasets<
  TError = Exclude<Awaited<ReturnType<typeof client.datasets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.datasets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.datasets.post>[0]
          options: Parameters<typeof client.datasets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDatasetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOptionsDatasetsMutationKey() {
  return ['datasets', '/datasets', 'OPTIONS'] as const
}

export function getOptionsDatasetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.datasets.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.datasets.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.datasets.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsDatasetsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.datasets.options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsDatasets<
  TError = Exclude<Awaited<ReturnType<typeof client.datasets.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.datasets.options>>, { error: null }>['data'],
        TError,
        { options?: Parameters<typeof client.datasets.options>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsDatasetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDatasetsDatasetIdQueryKey(params: Parameters<typeof client.datasets>[0]) {
  return ['datasets', '/datasets/{datasetId}', params] as const
}

export function getDatasetsDatasetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: Parameters<ReturnType<typeof client.datasets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatasetsDatasetIdQueryKey>
  >({
    queryKey: getDatasetsDatasetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .datasets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatasetsDatasetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetsDatasetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.datasets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDatasetsDatasetIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDatasetsDatasetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetsDatasetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.datasets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDatasetsDatasetIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteDatasetsDatasetIdMutationKey() {
  return ['datasets', '/datasets/{datasetId}', 'DELETE'] as const
}

export function getDeleteDatasetsDatasetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datasets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.datasets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.datasets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDatasetsDatasetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDatasetsDatasetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datasets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.datasets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.datasets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDatasetsDatasetIdMutationOptions<TError, TOnMutateResult>(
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

export function getOptionsDatasetsDatasetIdMutationKey() {
  return ['datasets', '/datasets/{datasetId}', 'OPTIONS'] as const
}

export function getOptionsDatasetsDatasetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datasets>['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.datasets>['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsDatasetsDatasetIdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.datasets(params).options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsDatasetsDatasetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datasets>['options']>>,
          { error: null }
        >['data'],
        TError,
        { options?: Parameters<ReturnType<typeof client.datasets>['options']>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsDatasetsDatasetIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchDatasetsDatasetIdMutationKey() {
  return ['datasets', '/datasets/{datasetId}', 'PATCH'] as const
}

export function getPatchDatasetsDatasetIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datasets>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datasets>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.datasets>['patch']>[0]
      options: Parameters<ReturnType<typeof client.datasets>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDatasetsDatasetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasets(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDatasetsDatasetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datasets>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datasets>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.datasets>['patch']>[0]
          options: Parameters<ReturnType<typeof client.datasets>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDatasetsDatasetIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeploymentEnvironmentsQueryKey(
  options?: Parameters<typeof client.deploymentEnvironments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['deploymentEnvironments', '/deploymentEnvironments', keyArgs] as const
}

export function getDeploymentEnvironmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.deploymentEnvironments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deploymentEnvironments.get>>['error'], null>,
>(options?: Parameters<typeof client.deploymentEnvironments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.deploymentEnvironments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDeploymentEnvironmentsQueryKey>
  >({
    queryKey: getDeploymentEnvironmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deploymentEnvironments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDeploymentEnvironments<
  TData = Extract<
    Awaited<ReturnType<typeof client.deploymentEnvironments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deploymentEnvironments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.deploymentEnvironments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeploymentEnvironmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.deploymentEnvironments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDeploymentEnvironmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDeploymentEnvironments<
  TData = Extract<
    Awaited<ReturnType<typeof client.deploymentEnvironments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deploymentEnvironments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.deploymentEnvironments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeploymentEnvironmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.deploymentEnvironments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDeploymentEnvironmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOptionsDeploymentEnvironmentsMutationKey() {
  return ['deploymentEnvironments', '/deploymentEnvironments', 'OPTIONS'] as const
}

export function getOptionsDeploymentEnvironmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.deploymentEnvironments.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.deploymentEnvironments.options>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<typeof client.deploymentEnvironments.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsDeploymentEnvironmentsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.deploymentEnvironments.options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsDeploymentEnvironments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.deploymentEnvironments.options>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.deploymentEnvironments.options>>,
          { error: null }
        >['data'],
        TError,
        { options?: Parameters<typeof client.deploymentEnvironments.options>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsDeploymentEnvironmentsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeploymentEnvironmentsDeploymentEnvironmentIdQueryKey(
  params: Parameters<typeof client.deploymentEnvironments>[0],
) {
  return [
    'deploymentEnvironments',
    '/deploymentEnvironments/{deploymentEnvironmentId}',
    params,
  ] as const
}

export function getDeploymentEnvironmentsDeploymentEnvironmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deploymentEnvironments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploymentEnvironments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentEnvironments>[0],
  options?: Parameters<ReturnType<typeof client.deploymentEnvironments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.deploymentEnvironments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeploymentEnvironmentsDeploymentEnvironmentIdQueryKey>
  >({
    queryKey: getDeploymentEnvironmentsDeploymentEnvironmentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .deploymentEnvironments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeploymentEnvironmentsDeploymentEnvironmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deploymentEnvironments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploymentEnvironments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentEnvironments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.deploymentEnvironments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeploymentEnvironmentsDeploymentEnvironmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.deploymentEnvironments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDeploymentEnvironmentsDeploymentEnvironmentIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeploymentEnvironmentsDeploymentEnvironmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deploymentEnvironments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploymentEnvironments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentEnvironments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.deploymentEnvironments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeploymentEnvironmentsDeploymentEnvironmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.deploymentEnvironments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeploymentEnvironmentsDeploymentEnvironmentIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOptionsDeploymentEnvironmentsDeploymentEnvironmentIdMutationKey() {
  return [
    'deploymentEnvironments',
    '/deploymentEnvironments/{deploymentEnvironmentId}',
    'OPTIONS',
  ] as const
}

export function getOptionsDeploymentEnvironmentsDeploymentEnvironmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploymentEnvironments>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.deploymentEnvironments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.deploymentEnvironments>['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.deploymentEnvironments>['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsDeploymentEnvironmentsDeploymentEnvironmentIdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.deploymentEnvironments(params).options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsDeploymentEnvironmentsDeploymentEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploymentEnvironments>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentEnvironments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.deploymentEnvironments>['options']>>,
          { error: null }
        >['data'],
        TError,
        { options?: Parameters<ReturnType<typeof client.deploymentEnvironments>['options']>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsDeploymentEnvironmentsDeploymentEnvironmentIdMutationOptions<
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

export function getDocumentsQueryKey(options?: Parameters<typeof client.documents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['documents', '/documents', keyArgs] as const
}

export function getDocumentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(options?: Parameters<typeof client.documents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsQueryKey>
  >({
    queryKey: getDocumentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.documents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDocuments<
  TData = Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.documents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDocumentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDocuments<
  TData = Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.documents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDocumentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDocumentsMutationKey() {
  return ['documents', '/documents', 'POST'] as const
}

export function getPostDocumentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.documents.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.documents.post>[0]
      options: Parameters<typeof client.documents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.documents.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.documents.post>[0]
          options: Parameters<typeof client.documents.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDocumentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDocumentsMutationKey() {
  return ['documents', '/documents', 'DELETE'] as const
}

export function getDeleteDocumentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.documents.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.documents.delete>[0]
      options?: Parameters<typeof client.documents.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.documents.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.documents.delete>[0]
          options?: Parameters<typeof client.documents.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDocumentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOptionsDocumentsMutationKey() {
  return ['documents', '/documents', 'OPTIONS'] as const
}

export function getOptionsDocumentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.documents.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.documents.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsDocumentsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.documents.options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.documents.options>>, { error: null }>['data'],
        TError,
        { options?: Parameters<typeof client.documents.options>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsDocumentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDocumentsDocumentIdQueryKey(params: Parameters<typeof client.documents>[0]) {
  return ['documents', '/documents/{documentId}', params] as const
}

export function getDocumentsDocumentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: Parameters<ReturnType<typeof client.documents>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsDocumentIdQueryKey>
  >({
    queryKey: getDocumentsDocumentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .documents(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDocumentsDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDocumentsDocumentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDocumentsDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDocumentsDocumentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteDocumentsDocumentIdMutationKey() {
  return ['documents', '/documents/{documentId}', 'DELETE'] as const
}

export function getDeleteDocumentsDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.documents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.documents>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.documents>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDocumentsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDocumentsDocumentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.documents>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.documents>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDocumentsDocumentIdMutationOptions<TError, TOnMutateResult>(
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

export function getOptionsDocumentsDocumentIdMutationKey() {
  return ['documents', '/documents/{documentId}', 'OPTIONS'] as const
}

export function getOptionsDocumentsDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.documents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.documents>['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsDocumentsDocumentIdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.documents(params).options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsDocumentsDocumentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['options']>>,
          { error: null }
        >['data'],
        TError,
        { options?: Parameters<ReturnType<typeof client.documents>['options']>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsDocumentsDocumentIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchDocumentsDocumentIdMutationKey() {
  return ['documents', '/documents/{documentId}', 'PATCH'] as const
}

export function getPatchDocumentsDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.documents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.documents>['patch']>[0]
      options: Parameters<ReturnType<typeof client.documents>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDocumentsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDocumentsDocumentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.documents>['patch']>[0]
          options: Parameters<ReturnType<typeof client.documents>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDocumentsDocumentIdMutationOptions<TError, TOnMutateResult>(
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

export function getLogsQueryKey(options?: Parameters<typeof client.logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs', keyArgs] as const
}

export function getLogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.get>>['error'], null>,
>(options?: Parameters<typeof client.logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogsQueryKey>
  >({
    queryKey: getLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLogs<
  TData = Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLogs<
  TData = Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOptionsLogsMutationKey() {
  return ['logs', '/logs', 'OPTIONS'] as const
}

export function getOptionsLogsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.logs.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.logs.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.logs.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsLogsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.logs.options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.logs.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.logs.options>>, { error: null }>['data'],
        TError,
        { options?: Parameters<typeof client.logs.options>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsLogsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLogsLogIdQueryKey(params: Parameters<typeof client.logs>[0]) {
  return ['logs', '/logs/{logId}', params] as const
}

export function getLogsLogIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.logs>[0],
  options?: Parameters<ReturnType<typeof client.logs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogsLogIdQueryKey>
  >({
    queryKey: getLogsLogIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .logs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLogsLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.logs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLogsLogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLogsLogIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLogsLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.logs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLogsLogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLogsLogIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOptionsLogsLogIdMutationKey() {
  return ['logs', '/logs/{logId}', 'OPTIONS'] as const
}

export function getOptionsLogsLogIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['options']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.logs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.logs>['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.logs>['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsLogsLogIdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.logs(params).options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsLogsLogId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['options']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.logs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.logs>['options']>>,
          { error: null }
        >['data'],
        TError,
        { options?: Parameters<ReturnType<typeof client.logs>['options']>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsLogsLogIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getModelsQueryKey(options?: Parameters<typeof client.models.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['models', '/models', keyArgs] as const
}

export function getModelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.models.get>>['error'], null>,
>(options?: Parameters<typeof client.models.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getModelsQueryKey>
  >({
    queryKey: getModelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useModels<
  TData = Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.models.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseModels<
  TData = Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.models.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostModelsMutationKey() {
  return ['models', '/models', 'POST'] as const
}

export function getPostModelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.models.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.models.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.models.post>[0]
      options: Parameters<typeof client.models.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.models.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModels<
  TError = Exclude<Awaited<ReturnType<typeof client.models.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.models.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.models.post>[0]
          options: Parameters<typeof client.models.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostModelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOptionsModelsMutationKey() {
  return ['models', '/models', 'OPTIONS'] as const
}

export function getOptionsModelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.models.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.models.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.models.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsModelsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.models.options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsModels<
  TError = Exclude<Awaited<ReturnType<typeof client.models.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.models.options>>, { error: null }>['data'],
        TError,
        { options?: Parameters<typeof client.models.options>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsModelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getModelsModelIdQueryKey(params: Parameters<typeof client.models>[0]) {
  return ['models', '/models/{modelId}', params] as const
}

export function getModelsModelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.models>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.models>[0],
  options?: Parameters<ReturnType<typeof client.models>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.models>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getModelsModelIdQueryKey>
  >({
    queryKey: getModelsModelIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .models(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useModelsModelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.models>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.models>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getModelsModelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.models>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getModelsModelIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseModelsModelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.models>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.models>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getModelsModelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.models>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getModelsModelIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteModelsModelIdMutationKey() {
  return ['models', '/models/{modelId}', 'DELETE'] as const
}

export function getDeleteModelsModelIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.models>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.models>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.models>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.models>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.models>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteModelsModelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.models(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteModelsModelId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.models>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.models>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.models>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.models>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteModelsModelIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOptionsModelsModelIdMutationKey() {
  return ['models', '/models/{modelId}', 'OPTIONS'] as const
}

export function getOptionsModelsModelIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.models>['options']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.models>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.models>['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.models>['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsModelsModelIdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.models(params).options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsModelsModelId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.models>['options']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.models>['options']>>,
          { error: null }
        >['data'],
        TError,
        { options?: Parameters<ReturnType<typeof client.models>['options']>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsModelsModelIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchModelsModelIdMutationKey() {
  return ['models', '/models/{modelId}', 'PATCH'] as const
}

export function getPatchModelsModelIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.models>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.models>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.models>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.models>['patch']>[0]
      options: Parameters<ReturnType<typeof client.models>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchModelsModelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.models(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchModelsModelId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.models>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.models>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.models>['patch']>[0]
          options: Parameters<ReturnType<typeof client.models>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchModelsModelIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getModelsModelIdDataBundlesQueryKey(
  params: Parameters<typeof client.models>[0],
  options?: Parameters<ReturnType<typeof client.models>['dataBundles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['models', '/models/{modelId}/dataBundles', params, keyArgs] as const
}

export function getModelsModelIdDataBundlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.models>[0],
  options?: Parameters<ReturnType<typeof client.models>['dataBundles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getModelsModelIdDataBundlesQueryKey>
  >({
    queryKey: getModelsModelIdDataBundlesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .models(params)
        .dataBundles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useModelsModelIdDataBundles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getModelsModelIdDataBundlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.models>['dataBundles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getModelsModelIdDataBundlesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseModelsModelIdDataBundles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getModelsModelIdDataBundlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.models>['dataBundles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getModelsModelIdDataBundlesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostModelsModelIdDataBundlesMutationKey() {
  return ['models', '/models/{modelId}/dataBundles', 'POST'] as const
}

export function getPostModelsModelIdDataBundlesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.models>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.models>['dataBundles']['post']>[0]
      options: Parameters<ReturnType<typeof client.models>['dataBundles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModelsModelIdDataBundlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.models(params).dataBundles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModelsModelIdDataBundles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.models>['dataBundles']['post']>[0]
          options: Parameters<ReturnType<typeof client.models>['dataBundles']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostModelsModelIdDataBundlesMutationOptions<TError, TOnMutateResult>(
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

export function getOptionsModelsModelIdDataBundlesMutationKey() {
  return ['models', '/models/{modelId}/dataBundles', 'OPTIONS'] as const
}

export function getOptionsModelsModelIdDataBundlesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.models>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.models>['dataBundles']['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsModelsModelIdDataBundlesMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.models(params).dataBundles.options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsModelsModelIdDataBundles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['options']>>,
          { error: null }
        >['data'],
        TError,
        { options?: Parameters<ReturnType<typeof client.models>['dataBundles']['options']>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsModelsModelIdDataBundlesMutationOptions<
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

export function getDeleteModelsModelIdDataBundlesDataBundleIdMutationKey() {
  return ['models', '/models/{modelId}/dataBundles/{dataBundleId}', 'DELETE'] as const
}

export function getDeleteModelsModelIdDataBundlesDataBundleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.models>['dataBundles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>['dataBundles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['dataBundles']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.models>['dataBundles']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.models>['dataBundles']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteModelsModelIdDataBundlesDataBundleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.models(params).dataBundles(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteModelsModelIdDataBundlesDataBundleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.models>['dataBundles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>['dataBundles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.models>['dataBundles']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.models>['dataBundles']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.models>['dataBundles']>['delete']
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
  const mutationDefaults = getDeleteModelsModelIdDataBundlesDataBundleIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOptionsModelsModelIdDataBundlesDataBundleIdMutationKey() {
  return ['models', '/models/{modelId}/dataBundles/{dataBundleId}', 'OPTIONS'] as const
}

export function getOptionsModelsModelIdDataBundlesDataBundleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.models>['dataBundles']>['options']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>['dataBundles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['dataBundles']>['options']>>,
      { error: null }
    >['data'],
    TError,
    {
      options?: Parameters<
        ReturnType<ReturnType<typeof client.models>['dataBundles']>['options']
      >[0]
    },
    TOnMutateResult
  >({
    mutationKey: getOptionsModelsModelIdDataBundlesDataBundleIdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.models(params).dataBundles(params2).options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsModelsModelIdDataBundlesDataBundleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.models>['dataBundles']>['options']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>['dataBundles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.models>['dataBundles']>['options']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          options?: Parameters<
            ReturnType<ReturnType<typeof client.models>['dataBundles']>['options']
          >[0]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsModelsModelIdDataBundlesDataBundleIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchModelsModelIdDataBundlesDataBundleIdMutationKey() {
  return ['models', '/models/{modelId}/dataBundles/{dataBundleId}', 'PATCH'] as const
}

export function getPatchModelsModelIdDataBundlesDataBundleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.models>['dataBundles']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>['dataBundles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['dataBundles']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.models>['dataBundles']>['patch']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.models>['dataBundles']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchModelsModelIdDataBundlesDataBundleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.models(params).dataBundles(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchModelsModelIdDataBundlesDataBundleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.models>['dataBundles']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>['dataBundles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['dataBundles']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.models>['dataBundles']>['patch']>[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.models>['dataBundles']>['patch']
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
  const mutationDefaults = getPatchModelsModelIdDataBundlesDataBundleIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getModelsModelIdTrainingsQueryKey(
  params: Parameters<typeof client.models>[0],
  options?: Parameters<ReturnType<typeof client.models>['trainings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['models', '/models/{modelId}/trainings', params, keyArgs] as const
}

export function getModelsModelIdTrainingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.models>[0],
  options?: Parameters<ReturnType<typeof client.models>['trainings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getModelsModelIdTrainingsQueryKey>
  >({
    queryKey: getModelsModelIdTrainingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .models(params)
        .trainings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useModelsModelIdTrainings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getModelsModelIdTrainingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.models>['trainings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getModelsModelIdTrainingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseModelsModelIdTrainings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getModelsModelIdTrainingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.models>['trainings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getModelsModelIdTrainingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostModelsModelIdTrainingsMutationKey() {
  return ['models', '/models/{modelId}/trainings', 'POST'] as const
}

export function getPostModelsModelIdTrainingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.models>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.models>['trainings']['post']>[0]
      options: Parameters<ReturnType<typeof client.models>['trainings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModelsModelIdTrainingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.models(params).trainings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModelsModelIdTrainings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.models>['trainings']['post']>[0]
          options: Parameters<ReturnType<typeof client.models>['trainings']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostModelsModelIdTrainingsMutationOptions<TError, TOnMutateResult>(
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

export function getOptionsModelsModelIdTrainingsMutationKey() {
  return ['models', '/models/{modelId}/trainings', 'OPTIONS'] as const
}

export function getOptionsModelsModelIdTrainingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.models>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.models>['trainings']['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsModelsModelIdTrainingsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.models(params).trainings.options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsModelsModelIdTrainings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['options']>>,
          { error: null }
        >['data'],
        TError,
        { options?: Parameters<ReturnType<typeof client.models>['trainings']['options']>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsModelsModelIdTrainingsMutationOptions<TError, TOnMutateResult>(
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

export function getOptionsModelsModelIdTrainingsTrainingIdMutationKey() {
  return ['models', '/models/{modelId}/trainings/{trainingId}', 'OPTIONS'] as const
}

export function getOptionsModelsModelIdTrainingsTrainingIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.models>['trainings']>['options']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>['trainings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['trainings']>['options']>>,
      { error: null }
    >['data'],
    TError,
    {
      options?: Parameters<ReturnType<ReturnType<typeof client.models>['trainings']>['options']>[0]
    },
    TOnMutateResult
  >({
    mutationKey: getOptionsModelsModelIdTrainingsTrainingIdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.models(params).trainings(params2).options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsModelsModelIdTrainingsTrainingId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.models>['trainings']>['options']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>['trainings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['trainings']>['options']>>,
          { error: null }
        >['data'],
        TError,
        {
          options?: Parameters<
            ReturnType<ReturnType<typeof client.models>['trainings']>['options']
          >[0]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsModelsModelIdTrainingsTrainingIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchModelsModelIdTrainingsTrainingIdMutationKey() {
  return ['models', '/models/{modelId}/trainings/{trainingId}', 'PATCH'] as const
}

export function getPatchModelsModelIdTrainingsTrainingIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.models>['trainings']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>['trainings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['trainings']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.models>['trainings']>['patch']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.models>['trainings']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchModelsModelIdTrainingsTrainingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.models(params).trainings(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchModelsModelIdTrainingsTrainingId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.models>['trainings']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>['trainings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['trainings']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.models>['trainings']>['patch']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.models>['trainings']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchModelsModelIdTrainingsTrainingIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganizationsQueryKey(options?: Parameters<typeof client.organizations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations', keyArgs] as const
}

export function getOrganizationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(options?: Parameters<typeof client.organizations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsQueryKey>
  >({
    queryKey: getOrganizationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizations<
  TData = Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrganizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrganizations<
  TData = Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrganizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOrganizationsMutationKey() {
  return ['organizations', '/organizations', 'POST'] as const
}

export function getPostOrganizationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.organizations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.organizations.post>[0]
      options: Parameters<typeof client.organizations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.organizations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.organizations.post>[0]
          options: Parameters<typeof client.organizations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOptionsOrganizationsMutationKey() {
  return ['organizations', '/organizations', 'OPTIONS'] as const
}

export function getOptionsOrganizationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.organizations.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.organizations.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsOrganizationsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.organizations.options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.organizations.options>>, { error: null }>['data'],
        TError,
        { options?: Parameters<typeof client.organizations.options>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsOrganizationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}', params] as const
}

export function getOrganizationsOrganizationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOptionsOrganizationsOrganizationIdMutationKey() {
  return ['organizations', '/organizations/{organizationId}', 'OPTIONS'] as const
}

export function getOptionsOrganizationsOrganizationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.organizations>['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsOrganizationsOrganizationIdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.organizations(params).options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsOrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['options']>>,
          { error: null }
        >['data'],
        TError,
        { options?: Parameters<ReturnType<typeof client.organizations>['options']>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsOrganizationsOrganizationIdMutationOptions<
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

export function getPatchOrganizationsOrganizationIdMutationKey() {
  return ['organizations', '/organizations/{organizationId}', 'PATCH'] as const
}

export function getPatchOrganizationsOrganizationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['patch']>[0]
      options: Parameters<ReturnType<typeof client.organizations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOrganizationsOrganizationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['patch']>[0]
          options: Parameters<ReturnType<typeof client.organizations>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOrganizationsOrganizationIdMutationOptions<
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

export function getPaymentMethodsQueryKey(
  options?: Parameters<typeof client.paymentMethods.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['paymentMethods', '/paymentMethods', keyArgs] as const
}

export function getPaymentMethodsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.paymentMethods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.paymentMethods.get>>['error'], null>,
>(options?: Parameters<typeof client.paymentMethods.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.paymentMethods.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentMethodsQueryKey>
  >({
    queryKey: getPaymentMethodsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.paymentMethods.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePaymentMethods<
  TData = Extract<Awaited<ReturnType<typeof client.paymentMethods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.paymentMethods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.paymentMethods.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentMethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.paymentMethods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPaymentMethodsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePaymentMethods<
  TData = Extract<Awaited<ReturnType<typeof client.paymentMethods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.paymentMethods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.paymentMethods.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentMethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.paymentMethods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPaymentMethodsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPaymentMethodsMutationKey() {
  return ['paymentMethods', '/paymentMethods', 'POST'] as const
}

export function getPostPaymentMethodsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.paymentMethods.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.paymentMethods.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.paymentMethods.post>[0]
      options: Parameters<typeof client.paymentMethods.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentMethodsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.paymentMethods.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentMethods<
  TError = Exclude<Awaited<ReturnType<typeof client.paymentMethods.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.paymentMethods.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.paymentMethods.post>[0]
          options: Parameters<typeof client.paymentMethods.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPaymentMethodsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOptionsPaymentMethodsMutationKey() {
  return ['paymentMethods', '/paymentMethods', 'OPTIONS'] as const
}

export function getOptionsPaymentMethodsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.paymentMethods.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.paymentMethods.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.paymentMethods.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsPaymentMethodsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.paymentMethods.options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsPaymentMethods<
  TError = Exclude<Awaited<ReturnType<typeof client.paymentMethods.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.paymentMethods.options>>, { error: null }>['data'],
        TError,
        { options?: Parameters<typeof client.paymentMethods.options>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsPaymentMethodsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPaymentMethodsPaymentMethodIdQueryKey(
  params: Parameters<typeof client.paymentMethods>[0],
) {
  return ['paymentMethods', '/paymentMethods/{paymentMethodId}', params] as const
}

export function getPaymentMethodsPaymentMethodIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentMethods>[0],
  options?: Parameters<ReturnType<typeof client.paymentMethods>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentMethodsPaymentMethodIdQueryKey>
  >({
    queryKey: getPaymentMethodsPaymentMethodIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .paymentMethods(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePaymentMethodsPaymentMethodId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentMethods>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentMethodsPaymentMethodIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.paymentMethods>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPaymentMethodsPaymentMethodIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePaymentMethodsPaymentMethodId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentMethods>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentMethodsPaymentMethodIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.paymentMethods>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPaymentMethodsPaymentMethodIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeletePaymentMethodsPaymentMethodIdMutationKey() {
  return ['paymentMethods', '/paymentMethods/{paymentMethodId}', 'DELETE'] as const
}

export function getDeletePaymentMethodsPaymentMethodIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.paymentMethods>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.paymentMethods>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.paymentMethods>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePaymentMethodsPaymentMethodIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.paymentMethods(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePaymentMethodsPaymentMethodId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.paymentMethods>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.paymentMethods>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.paymentMethods>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePaymentMethodsPaymentMethodIdMutationOptions<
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

export function getOptionsPaymentMethodsPaymentMethodIdMutationKey() {
  return ['paymentMethods', '/paymentMethods/{paymentMethodId}', 'OPTIONS'] as const
}

export function getOptionsPaymentMethodsPaymentMethodIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.paymentMethods>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.paymentMethods>['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsPaymentMethodsPaymentMethodIdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.paymentMethods(params).options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsPaymentMethodsPaymentMethodId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.paymentMethods>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['options']>>,
          { error: null }
        >['data'],
        TError,
        { options?: Parameters<ReturnType<typeof client.paymentMethods>['options']>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsPaymentMethodsPaymentMethodIdMutationOptions<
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

export function getPatchPaymentMethodsPaymentMethodIdMutationKey() {
  return ['paymentMethods', '/paymentMethods/{paymentMethodId}', 'PATCH'] as const
}

export function getPatchPaymentMethodsPaymentMethodIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.paymentMethods>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.paymentMethods>['patch']>[0]
      options: Parameters<ReturnType<typeof client.paymentMethods>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPaymentMethodsPaymentMethodIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.paymentMethods(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPaymentMethodsPaymentMethodId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.paymentMethods>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.paymentMethods>['patch']>[0]
          options: Parameters<ReturnType<typeof client.paymentMethods>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPaymentMethodsPaymentMethodIdMutationOptions<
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

export function getPlansQueryKey(options?: Parameters<typeof client.plans.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plans', '/plans', keyArgs] as const
}

export function getPlansQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plans.get>>['error'], null>,
>(options?: Parameters<typeof client.plans.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlansQueryKey>
  >({
    queryKey: getPlansQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.plans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePlans<
  TData = Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPlansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlans<
  TData = Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPlansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOptionsPlansMutationKey() {
  return ['plans', '/plans', 'OPTIONS'] as const
}

export function getOptionsPlansMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.plans.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.plans.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.plans.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsPlansMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.plans.options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsPlans<
  TError = Exclude<Awaited<ReturnType<typeof client.plans.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.plans.options>>, { error: null }>['data'],
        TError,
        { options?: Parameters<typeof client.plans.options>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsPlansMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPlansPlanIdQueryKey(params: Parameters<typeof client.plans>[0]) {
  return ['plans', '/plans/{planId}', params] as const
}

export function getPlansPlanIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.plans>[0],
  options?: Parameters<ReturnType<typeof client.plans>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlansPlanIdQueryKey>
  >({
    queryKey: getPlansPlanIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .plans(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePlansPlanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlansPlanIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.plans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPlansPlanIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlansPlanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlansPlanIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.plans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPlansPlanIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOptionsPlansPlanIdMutationKey() {
  return ['plans', '/plans/{planId}', 'OPTIONS'] as const
}

export function getOptionsPlansPlanIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['options']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.plans>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.plans>['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.plans>['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsPlansPlanIdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.plans(params).options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsPlansPlanId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['options']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.plans>['options']>>,
          { error: null }
        >['data'],
        TError,
        { options?: Parameters<ReturnType<typeof client.plans>['options']>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsPlansPlanIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPredictionsQueryKey(options?: Parameters<typeof client.predictions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['predictions', '/predictions', keyArgs] as const
}

export function getPredictionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.predictions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.predictions.get>>['error'], null>,
>(options?: Parameters<typeof client.predictions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.predictions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPredictionsQueryKey>
  >({
    queryKey: getPredictionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.predictions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePredictions<
  TData = Extract<Awaited<ReturnType<typeof client.predictions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.predictions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.predictions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPredictionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.predictions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPredictionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePredictions<
  TData = Extract<Awaited<ReturnType<typeof client.predictions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.predictions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.predictions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPredictionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.predictions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPredictionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPredictionsMutationKey() {
  return ['predictions', '/predictions', 'POST'] as const
}

export function getPostPredictionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.predictions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.predictions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.predictions.post>[0]
      options: Parameters<typeof client.predictions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPredictionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.predictions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPredictions<
  TError = Exclude<Awaited<ReturnType<typeof client.predictions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.predictions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.predictions.post>[0]
          options: Parameters<typeof client.predictions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPredictionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOptionsPredictionsMutationKey() {
  return ['predictions', '/predictions', 'OPTIONS'] as const
}

export function getOptionsPredictionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.predictions.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.predictions.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.predictions.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsPredictionsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.predictions.options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsPredictions<
  TError = Exclude<Awaited<ReturnType<typeof client.predictions.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.predictions.options>>, { error: null }>['data'],
        TError,
        { options?: Parameters<typeof client.predictions.options>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsPredictionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProfilesProfileIdQueryKey(params: Parameters<typeof client.profiles>[0]) {
  return ['profiles', '/profiles/{profileId}', params] as const
}

export function getProfilesProfileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.profiles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.profiles>[0],
  options?: Parameters<ReturnType<typeof client.profiles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.profiles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProfilesProfileIdQueryKey>
  >({
    queryKey: getProfilesProfileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .profiles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProfilesProfileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.profiles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.profiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.profiles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProfilesProfileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.profiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProfilesProfileIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProfilesProfileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.profiles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.profiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.profiles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProfilesProfileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.profiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProfilesProfileIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOptionsProfilesProfileIdMutationKey() {
  return ['profiles', '/profiles/{profileId}', 'OPTIONS'] as const
}

export function getOptionsProfilesProfileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.profiles>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.profiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.profiles>['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.profiles>['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsProfilesProfileIdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.profiles(params).options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsProfilesProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.profiles>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.profiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.profiles>['options']>>,
          { error: null }
        >['data'],
        TError,
        { options?: Parameters<ReturnType<typeof client.profiles>['options']>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsProfilesProfileIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchProfilesProfileIdMutationKey() {
  return ['profiles', '/profiles/{profileId}', 'PATCH'] as const
}

export function getPatchProfilesProfileIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.profiles>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.profiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.profiles>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.profiles>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.profiles>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProfilesProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.profiles(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchProfilesProfileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.profiles>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.profiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.profiles>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.profiles>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.profiles>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchProfilesProfileIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSecretsQueryKey(options?: Parameters<typeof client.secrets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['secrets', '/secrets', keyArgs] as const
}

export function getSecretsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.get>>['error'], null>,
>(options?: Parameters<typeof client.secrets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSecretsQueryKey>
  >({
    queryKey: getSecretsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.secrets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSecrets<
  TData = Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSecretsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.secrets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSecretsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSecrets<
  TData = Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSecretsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.secrets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSecretsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSecretsMutationKey() {
  return ['secrets', '/secrets', 'POST'] as const
}

export function getPostSecretsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.secrets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.secrets.post>[0]
      options: Parameters<typeof client.secrets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSecretsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secrets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSecrets<
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.secrets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.secrets.post>[0]
          options: Parameters<typeof client.secrets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSecretsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOptionsSecretsMutationKey() {
  return ['secrets', '/secrets', 'OPTIONS'] as const
}

export function getOptionsSecretsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.secrets.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.secrets.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsSecretsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.secrets.options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsSecrets<
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.secrets.options>>, { error: null }>['data'],
        TError,
        { options?: Parameters<typeof client.secrets.options>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsSecretsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSecretsSecretIdMutationKey() {
  return ['secrets', '/secrets/{secretId}', 'DELETE'] as const
}

export function getDeleteSecretsSecretIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.secrets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.secrets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.secrets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.secrets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSecretsSecretIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secrets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSecretsSecretId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.secrets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.secrets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.secrets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.secrets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSecretsSecretIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOptionsSecretsSecretIdMutationKey() {
  return ['secrets', '/secrets/{secretId}', 'OPTIONS'] as const
}

export function getOptionsSecretsSecretIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.secrets>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.secrets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.secrets>['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.secrets>['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsSecretsSecretIdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.secrets(params).options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsSecretsSecretId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.secrets>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.secrets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.secrets>['options']>>,
          { error: null }
        >['data'],
        TError,
        { options?: Parameters<ReturnType<typeof client.secrets>['options']>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsSecretsSecretIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSecretsSecretIdMutationKey() {
  return ['secrets', '/secrets/{secretId}', 'PATCH'] as const
}

export function getPatchSecretsSecretIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.secrets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.secrets>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.secrets>['patch']>[0]
      options: Parameters<ReturnType<typeof client.secrets>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSecretsSecretIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secrets(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSecretsSecretId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.secrets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.secrets>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.secrets>['patch']>[0]
          options: Parameters<ReturnType<typeof client.secrets>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSecretsSecretIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSignupMutationKey() {
  return ['signup', '/signup', 'POST'] as const
}

export function getPostSignupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.signup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.signup.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.signup.post>[0]
      options: Parameters<typeof client.signup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSignupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSignup<
  TError = Exclude<Awaited<ReturnType<typeof client.signup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.signup.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.signup.post>[0]
          options: Parameters<typeof client.signup.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSignupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOptionsSignupMutationKey() {
  return ['signup', '/signup', 'OPTIONS'] as const
}

export function getOptionsSignupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.signup.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.signup.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.signup.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsSignupMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.signup.options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsSignup<
  TError = Exclude<Awaited<ReturnType<typeof client.signup.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.signup.options>>, { error: null }>['data'],
        TError,
        { options?: Parameters<typeof client.signup.options>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsSignupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTransitionsQueryKey(options?: Parameters<typeof client.transitions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transitions', '/transitions', keyArgs] as const
}

export function getTransitionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.transitions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transitions.get>>['error'], null>,
>(options?: Parameters<typeof client.transitions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.transitions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTransitionsQueryKey>
  >({
    queryKey: getTransitionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.transitions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTransitions<
  TData = Extract<Awaited<ReturnType<typeof client.transitions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transitions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.transitions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTransitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTransitionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTransitions<
  TData = Extract<Awaited<ReturnType<typeof client.transitions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transitions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.transitions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTransitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTransitionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTransitionsMutationKey() {
  return ['transitions', '/transitions', 'POST'] as const
}

export function getPostTransitionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transitions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transitions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transitions.post>[0]
      options: Parameters<typeof client.transitions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transitions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTransitions<
  TError = Exclude<Awaited<ReturnType<typeof client.transitions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.transitions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.transitions.post>[0]
          options: Parameters<typeof client.transitions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTransitionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOptionsTransitionsMutationKey() {
  return ['transitions', '/transitions', 'OPTIONS'] as const
}

export function getOptionsTransitionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transitions.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transitions.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.transitions.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsTransitionsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.transitions.options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsTransitions<
  TError = Exclude<Awaited<ReturnType<typeof client.transitions.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.transitions.options>>, { error: null }>['data'],
        TError,
        { options?: Parameters<typeof client.transitions.options>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsTransitionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTransitionsTransitionIdQueryKey(
  params: Parameters<typeof client.transitions>[0],
) {
  return ['transitions', '/transitions/{transitionId}', params] as const
}

export function getTransitionsTransitionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transitions>[0],
  options?: Parameters<ReturnType<typeof client.transitions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transitions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransitionsTransitionIdQueryKey>
  >({
    queryKey: getTransitionsTransitionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .transitions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTransitionsTransitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transitions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transitions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransitionsTransitionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transitions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTransitionsTransitionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTransitionsTransitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transitions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transitions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransitionsTransitionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transitions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTransitionsTransitionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteTransitionsTransitionIdMutationKey() {
  return ['transitions', '/transitions/{transitionId}', 'DELETE'] as const
}

export function getDeleteTransitionsTransitionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transitions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transitions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.transitions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.transitions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTransitionsTransitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transitions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTransitionsTransitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.transitions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transitions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.transitions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.transitions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTransitionsTransitionIdMutationOptions<TError, TOnMutateResult>(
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

export function getOptionsTransitionsTransitionIdMutationKey() {
  return ['transitions', '/transitions/{transitionId}', 'OPTIONS'] as const
}

export function getOptionsTransitionsTransitionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transitions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transitions>['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.transitions>['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsTransitionsTransitionIdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.transitions(params).options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsTransitionsTransitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.transitions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transitions>['options']>>,
          { error: null }
        >['data'],
        TError,
        { options?: Parameters<ReturnType<typeof client.transitions>['options']>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsTransitionsTransitionIdMutationOptions<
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

export function getPatchTransitionsTransitionIdMutationKey() {
  return ['transitions', '/transitions/{transitionId}', 'PATCH'] as const
}

export function getPatchTransitionsTransitionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transitions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transitions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.transitions>['patch']>[0]
      options: Parameters<ReturnType<typeof client.transitions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTransitionsTransitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transitions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTransitionsTransitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.transitions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transitions>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.transitions>['patch']>[0]
          options: Parameters<ReturnType<typeof client.transitions>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTransitionsTransitionIdMutationOptions<TError, TOnMutateResult>(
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

export function getTransitionsTransitionIdExecutionsQueryKey(
  params: Parameters<typeof client.transitions>[0],
  options?: Parameters<ReturnType<typeof client.transitions>['executions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transitions', '/transitions/{transitionId}/executions', params, keyArgs] as const
}

export function getTransitionsTransitionIdExecutionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transitions>[0],
  options?: Parameters<ReturnType<typeof client.transitions>['executions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransitionsTransitionIdExecutionsQueryKey>
  >({
    queryKey: getTransitionsTransitionIdExecutionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .transitions(params)
        .executions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTransitionsTransitionIdExecutions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transitions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransitionsTransitionIdExecutionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transitions>['executions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTransitionsTransitionIdExecutionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTransitionsTransitionIdExecutions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transitions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransitionsTransitionIdExecutionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transitions>['executions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTransitionsTransitionIdExecutionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTransitionsTransitionIdExecutionsMutationKey() {
  return ['transitions', '/transitions/{transitionId}/executions', 'POST'] as const
}

export function getPostTransitionsTransitionIdExecutionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transitions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.transitions>['executions']['post']>[0]
      options: Parameters<ReturnType<typeof client.transitions>['executions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransitionsTransitionIdExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transitions(params).executions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTransitionsTransitionIdExecutions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.transitions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.transitions>['executions']['post']>[0]
          options: Parameters<ReturnType<typeof client.transitions>['executions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTransitionsTransitionIdExecutionsMutationOptions<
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

export function getOptionsTransitionsTransitionIdExecutionsMutationKey() {
  return ['transitions', '/transitions/{transitionId}/executions', 'OPTIONS'] as const
}

export function getOptionsTransitionsTransitionIdExecutionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transitions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.transitions>['executions']['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsTransitionsTransitionIdExecutionsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.transitions(params).executions.options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsTransitionsTransitionIdExecutions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.transitions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['options']>>,
          { error: null }
        >['data'],
        TError,
        { options?: Parameters<ReturnType<typeof client.transitions>['executions']['options']>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsTransitionsTransitionIdExecutionsMutationOptions<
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

export function getTransitionsTransitionIdExecutionsExecutionIdQueryKey(
  params: Parameters<typeof client.transitions>[0],
  params2: Parameters<ReturnType<typeof client.transitions>['executions']>[0],
) {
  return [
    'transitions',
    '/transitions/{transitionId}/executions/{executionId}',
    params,
    params2,
  ] as const
}

export function getTransitionsTransitionIdExecutionsExecutionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.transitions>[0],
  params2: Parameters<ReturnType<typeof client.transitions>['executions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.transitions>['executions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransitionsTransitionIdExecutionsExecutionIdQueryKey>
  >({
    queryKey: getTransitionsTransitionIdExecutionsExecutionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .transitions(params)
        .executions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTransitionsTransitionIdExecutionsExecutionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.transitions>[0],
  params2: Parameters<ReturnType<typeof client.transitions>['executions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransitionsTransitionIdExecutionsExecutionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.transitions>['executions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTransitionsTransitionIdExecutionsExecutionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTransitionsTransitionIdExecutionsExecutionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.transitions>[0],
  params2: Parameters<ReturnType<typeof client.transitions>['executions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransitionsTransitionIdExecutionsExecutionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.transitions>['executions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTransitionsTransitionIdExecutionsExecutionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOptionsTransitionsTransitionIdExecutionsExecutionIdMutationKey() {
  return ['transitions', '/transitions/{transitionId}/executions/{executionId}', 'OPTIONS'] as const
}

export function getOptionsTransitionsTransitionIdExecutionsExecutionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['options']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.transitions>[0],
  params2: Parameters<ReturnType<typeof client.transitions>['executions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['options']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      options?: Parameters<
        ReturnType<ReturnType<typeof client.transitions>['executions']>['options']
      >[0]
    },
    TOnMutateResult
  >({
    mutationKey: getOptionsTransitionsTransitionIdExecutionsExecutionIdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.transitions(params).executions(params2).options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsTransitionsTransitionIdExecutionsExecutionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['options']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.transitions>[0],
  params2: Parameters<ReturnType<typeof client.transitions>['executions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['options']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          options?: Parameters<
            ReturnType<ReturnType<typeof client.transitions>['executions']>['options']
          >[0]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsTransitionsTransitionIdExecutionsExecutionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchTransitionsTransitionIdExecutionsExecutionIdMutationKey() {
  return ['transitions', '/transitions/{transitionId}/executions/{executionId}', 'PATCH'] as const
}

export function getPatchTransitionsTransitionIdExecutionsExecutionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.transitions>[0],
  params2: Parameters<ReturnType<typeof client.transitions>['executions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.transitions>['executions']>['patch']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.transitions>['executions']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTransitionsTransitionIdExecutionsExecutionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .transitions(params)
        .executions(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTransitionsTransitionIdExecutionsExecutionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.transitions>[0],
  params2: Parameters<ReturnType<typeof client.transitions>['executions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.transitions>['executions']>['patch']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.transitions>['executions']>['patch']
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
  const mutationDefaults = getPatchTransitionsTransitionIdExecutionsExecutionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTransitionsTransitionIdExecutionsExecutionIdHeartbeatsMutationKey() {
  return [
    'transitions',
    '/transitions/{transitionId}/executions/{executionId}/heartbeats',
    'POST',
  ] as const
}

export function getPostTransitionsTransitionIdExecutionsExecutionIdHeartbeatsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.transitions>['executions']>['heartbeats']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.transitions>[0],
  params2: Parameters<ReturnType<typeof client.transitions>['executions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.transitions>['executions']>['heartbeats']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.transitions>['executions']>['heartbeats']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.transitions>['executions']>['heartbeats']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransitionsTransitionIdExecutionsExecutionIdHeartbeatsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .transitions(params)
        .executions(params2)
        .heartbeats.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTransitionsTransitionIdExecutionsExecutionIdHeartbeats<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.transitions>['executions']>['heartbeats']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.transitions>[0],
  params2: Parameters<ReturnType<typeof client.transitions>['executions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.transitions>['executions']>['heartbeats']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.transitions>['executions']>['heartbeats']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.transitions>['executions']>['heartbeats']['post']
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
  const mutationDefaults =
    getPostTransitionsTransitionIdExecutionsExecutionIdHeartbeatsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOptionsTransitionsTransitionIdExecutionsExecutionIdHeartbeatsMutationKey() {
  return [
    'transitions',
    '/transitions/{transitionId}/executions/{executionId}/heartbeats',
    'OPTIONS',
  ] as const
}

export function getOptionsTransitionsTransitionIdExecutionsExecutionIdHeartbeatsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.transitions>['executions']>['heartbeats']['options']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.transitions>[0],
  params2: Parameters<ReturnType<typeof client.transitions>['executions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.transitions>['executions']>['heartbeats']['options']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      options?: Parameters<
        ReturnType<ReturnType<typeof client.transitions>['executions']>['heartbeats']['options']
      >[0]
    },
    TOnMutateResult
  >({
    mutationKey: getOptionsTransitionsTransitionIdExecutionsExecutionIdHeartbeatsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client
        .transitions(params)
        .executions(params2)
        .heartbeats.options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsTransitionsTransitionIdExecutionsExecutionIdHeartbeats<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.transitions>['executions']>['heartbeats']['options']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.transitions>[0],
  params2: Parameters<ReturnType<typeof client.transitions>['executions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.transitions>['executions']
              >['heartbeats']['options']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          options?: Parameters<
            ReturnType<ReturnType<typeof client.transitions>['executions']>['heartbeats']['options']
          >[0]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getOptionsTransitionsTransitionIdExecutionsExecutionIdHeartbeatsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersQueryKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function getUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: Parameters<typeof client.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >({
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsersMutationKey() {
  return ['users', '/users', 'POST'] as const
}

export function getPostUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.post>[0]
      options: Parameters<typeof client.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.post>[0]
          options: Parameters<typeof client.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOptionsUsersMutationKey() {
  return ['users', '/users', 'OPTIONS'] as const
}

export function getOptionsUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.users.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsUsersMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.users.options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.options>>, { error: null }>['data'],
        TError,
        { options?: Parameters<typeof client.users.options>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserIdQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}', params] as const
}

export function getUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdQueryKey>
  >({
    queryKey: getUsersUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteUsersUserIdMutationKey() {
  return ['users', '/users/{userId}', 'DELETE'] as const
}

export function getDeleteUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOptionsUsersUserIdMutationKey() {
  return ['users', '/users/{userId}', 'OPTIONS'] as const
}

export function getOptionsUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['options']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.users>['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsUsersUserIdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.users(params).options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['options']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['options']>>,
          { error: null }
        >['data'],
        TError,
        { options?: Parameters<ReturnType<typeof client.users>['options']>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsUsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchUsersUserIdMutationKey() {
  return ['users', '/users/{userId}', 'PATCH'] as const
}

export function getPatchUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['patch']>[0]
      options: Parameters<ReturnType<typeof client.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['patch']>[0]
          options: Parameters<ReturnType<typeof client.users>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWorkflowsQueryKey(options?: Parameters<typeof client.workflows.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workflows', '/workflows', keyArgs] as const
}

export function getWorkflowsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.get>>['error'], null>,
>(options?: Parameters<typeof client.workflows.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWorkflowsQueryKey>
  >({
    queryKey: getWorkflowsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.workflows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWorkflows<
  TData = Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.workflows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWorkflowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWorkflows<
  TData = Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.workflows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWorkflowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWorkflowsMutationKey() {
  return ['workflows', '/workflows', 'POST'] as const
}

export function getPostWorkflowsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.workflows.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.workflows.post>[0]
      options: Parameters<typeof client.workflows.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkflowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workflows.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkflows<
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.workflows.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.workflows.post>[0]
          options: Parameters<typeof client.workflows.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkflowsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOptionsWorkflowsMutationKey() {
  return ['workflows', '/workflows', 'OPTIONS'] as const
}

export function getOptionsWorkflowsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.workflows.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.workflows.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsWorkflowsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.workflows.options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsWorkflows<
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.workflows.options>>, { error: null }>['data'],
        TError,
        { options?: Parameters<typeof client.workflows.options>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsWorkflowsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWorkflowsWorkflowIdQueryKey(params: Parameters<typeof client.workflows>[0]) {
  return ['workflows', '/workflows/{workflowId}', params] as const
}

export function getWorkflowsWorkflowIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: Parameters<ReturnType<typeof client.workflows>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkflowsWorkflowIdQueryKey>
  >({
    queryKey: getWorkflowsWorkflowIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workflows(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkflowsWorkflowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowsWorkflowIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workflows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkflowsWorkflowIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkflowsWorkflowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowsWorkflowIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workflows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkflowsWorkflowIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteWorkflowsWorkflowIdMutationKey() {
  return ['workflows', '/workflows/{workflowId}', 'DELETE'] as const
}

export function getDeleteWorkflowsWorkflowIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workflows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workflows>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.workflows>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.workflows>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWorkflowsWorkflowIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workflows(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workflows>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.workflows>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.workflows>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWorkflowsWorkflowIdMutationOptions<TError, TOnMutateResult>(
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

export function getOptionsWorkflowsWorkflowIdMutationKey() {
  return ['workflows', '/workflows/{workflowId}', 'OPTIONS'] as const
}

export function getOptionsWorkflowsWorkflowIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workflows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workflows>['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.workflows>['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsWorkflowsWorkflowIdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.workflows(params).options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workflows>['options']>>,
          { error: null }
        >['data'],
        TError,
        { options?: Parameters<ReturnType<typeof client.workflows>['options']>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsWorkflowsWorkflowIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchWorkflowsWorkflowIdMutationKey() {
  return ['workflows', '/workflows/{workflowId}', 'PATCH'] as const
}

export function getPatchWorkflowsWorkflowIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workflows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workflows>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workflows>['patch']>[0]
      options: Parameters<ReturnType<typeof client.workflows>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWorkflowsWorkflowIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workflows(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workflows>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.workflows>['patch']>[0]
          options: Parameters<ReturnType<typeof client.workflows>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWorkflowsWorkflowIdMutationOptions<TError, TOnMutateResult>(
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

export function getWorkflowsWorkflowIdExecutionsQueryKey(
  params: Parameters<typeof client.workflows>[0],
  options?: Parameters<ReturnType<typeof client.workflows>['executions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workflows', '/workflows/{workflowId}/executions', params, keyArgs] as const
}

export function getWorkflowsWorkflowIdExecutionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: Parameters<ReturnType<typeof client.workflows>['executions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkflowsWorkflowIdExecutionsQueryKey>
  >({
    queryKey: getWorkflowsWorkflowIdExecutionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workflows(params)
        .executions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkflowsWorkflowIdExecutions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowsWorkflowIdExecutionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workflows>['executions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkflowsWorkflowIdExecutionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkflowsWorkflowIdExecutions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowsWorkflowIdExecutionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workflows>['executions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkflowsWorkflowIdExecutionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWorkflowsWorkflowIdExecutionsMutationKey() {
  return ['workflows', '/workflows/{workflowId}/executions', 'POST'] as const
}

export function getPostWorkflowsWorkflowIdExecutionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workflows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workflows>['executions']['post']>[0]
      options: Parameters<ReturnType<typeof client.workflows>['executions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkflowsWorkflowIdExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workflows(params).executions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkflowsWorkflowIdExecutions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.workflows>['executions']['post']>[0]
          options: Parameters<ReturnType<typeof client.workflows>['executions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkflowsWorkflowIdExecutionsMutationOptions<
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

export function getOptionsWorkflowsWorkflowIdExecutionsMutationKey() {
  return ['workflows', '/workflows/{workflowId}/executions', 'OPTIONS'] as const
}

export function getOptionsWorkflowsWorkflowIdExecutionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workflows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.workflows>['executions']['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsWorkflowsWorkflowIdExecutionsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.workflows(params).executions.options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsWorkflowsWorkflowIdExecutions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['options']>>,
          { error: null }
        >['data'],
        TError,
        { options?: Parameters<ReturnType<typeof client.workflows>['executions']['options']>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsWorkflowsWorkflowIdExecutionsMutationOptions<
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

export function getWorkflowsWorkflowIdExecutionsExecutionIdQueryKey(
  params: Parameters<typeof client.workflows>[0],
  params2: Parameters<ReturnType<typeof client.workflows>['executions']>[0],
) {
  return ['workflows', '/workflows/{workflowId}/executions/{executionId}', params, params2] as const
}

export function getWorkflowsWorkflowIdExecutionsExecutionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflows>[0],
  params2: Parameters<ReturnType<typeof client.workflows>['executions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.workflows>['executions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkflowsWorkflowIdExecutionsExecutionIdQueryKey>
  >({
    queryKey: getWorkflowsWorkflowIdExecutionsExecutionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workflows(params)
        .executions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkflowsWorkflowIdExecutionsExecutionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflows>[0],
  params2: Parameters<ReturnType<typeof client.workflows>['executions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowsWorkflowIdExecutionsExecutionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.workflows>['executions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkflowsWorkflowIdExecutionsExecutionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkflowsWorkflowIdExecutionsExecutionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflows>[0],
  params2: Parameters<ReturnType<typeof client.workflows>['executions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowsWorkflowIdExecutionsExecutionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.workflows>['executions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkflowsWorkflowIdExecutionsExecutionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteWorkflowsWorkflowIdExecutionsExecutionIdMutationKey() {
  return ['workflows', '/workflows/{workflowId}/executions/{executionId}', 'DELETE'] as const
}

export function getDeleteWorkflowsWorkflowIdExecutionsExecutionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workflows>[0],
  params2: Parameters<ReturnType<typeof client.workflows>['executions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.workflows>['executions']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.workflows>['executions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWorkflowsWorkflowIdExecutionsExecutionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workflows(params)
        .executions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWorkflowsWorkflowIdExecutionsExecutionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workflows>[0],
  params2: Parameters<ReturnType<typeof client.workflows>['executions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.workflows>['executions']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.workflows>['executions']>['delete']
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
  const mutationDefaults = getDeleteWorkflowsWorkflowIdExecutionsExecutionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOptionsWorkflowsWorkflowIdExecutionsExecutionIdMutationKey() {
  return ['workflows', '/workflows/{workflowId}/executions/{executionId}', 'OPTIONS'] as const
}

export function getOptionsWorkflowsWorkflowIdExecutionsExecutionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['options']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workflows>[0],
  params2: Parameters<ReturnType<typeof client.workflows>['executions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['options']>>,
      { error: null }
    >['data'],
    TError,
    {
      options?: Parameters<
        ReturnType<ReturnType<typeof client.workflows>['executions']>['options']
      >[0]
    },
    TOnMutateResult
  >({
    mutationKey: getOptionsWorkflowsWorkflowIdExecutionsExecutionIdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.workflows(params).executions(params2).options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsWorkflowsWorkflowIdExecutionsExecutionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['options']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workflows>[0],
  params2: Parameters<ReturnType<typeof client.workflows>['executions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['options']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          options?: Parameters<
            ReturnType<ReturnType<typeof client.workflows>['executions']>['options']
          >[0]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getOptionsWorkflowsWorkflowIdExecutionsExecutionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchWorkflowsWorkflowIdExecutionsExecutionIdMutationKey() {
  return ['workflows', '/workflows/{workflowId}/executions/{executionId}', 'PATCH'] as const
}

export function getPatchWorkflowsWorkflowIdExecutionsExecutionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workflows>[0],
  params2: Parameters<ReturnType<typeof client.workflows>['executions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.workflows>['executions']>['patch']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.workflows>['executions']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWorkflowsWorkflowIdExecutionsExecutionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workflows(params)
        .executions(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWorkflowsWorkflowIdExecutionsExecutionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workflows>[0],
  params2: Parameters<ReturnType<typeof client.workflows>['executions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.workflows>['executions']>['patch']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.workflows>['executions']>['patch']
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
  const mutationDefaults = getPatchWorkflowsWorkflowIdExecutionsExecutionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
