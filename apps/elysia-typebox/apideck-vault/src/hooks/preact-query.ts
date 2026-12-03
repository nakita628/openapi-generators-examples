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

export function getVaultKey() {
  return ['vault'] as const
}

export function getVaultAuthorizeServiceIdApplicationIdQueryKey(
  params: Parameters<typeof client.vault.authorize>[0],
  params2: Parameters<ReturnType<typeof client.vault.authorize>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'vault',
    '/vault/authorize/{service_id}/{application_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVaultAuthorizeServiceIdApplicationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.authorize>[0],
  params2: Parameters<ReturnType<typeof client.vault.authorize>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVaultAuthorizeServiceIdApplicationIdQueryKey>
  >({
    queryKey: getVaultAuthorizeServiceIdApplicationIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vault
        .authorize(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVaultAuthorizeServiceIdApplicationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.authorize>[0],
  params2: Parameters<ReturnType<typeof client.vault.authorize>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVaultAuthorizeServiceIdApplicationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVaultAuthorizeServiceIdApplicationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVaultAuthorizeServiceIdApplicationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.authorize>[0],
  params2: Parameters<ReturnType<typeof client.vault.authorize>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVaultAuthorizeServiceIdApplicationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.vault.authorize>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVaultAuthorizeServiceIdApplicationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getVaultCallbackQueryKey(options: Parameters<typeof client.vault.callback.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vault', '/vault/callback', keyArgs] as const
}

export function getVaultCallbackQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.vault.callback.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vault.callback.get>>['error'], null>,
>(options: Parameters<typeof client.vault.callback.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.vault.callback.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVaultCallbackQueryKey>
  >({
    queryKey: getVaultCallbackQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vault.callback.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVaultCallback<
  TData = Extract<Awaited<ReturnType<typeof client.vault.callback.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vault.callback.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.vault.callback.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVaultCallbackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.vault.callback.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getVaultCallbackQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVaultCallback<
  TData = Extract<Awaited<ReturnType<typeof client.vault.callback.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vault.callback.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.vault.callback.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVaultCallbackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.vault.callback.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getVaultCallbackQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVaultConnectionsQueryKey(
  options: Parameters<typeof client.vault.connections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vault', '/vault/connections', keyArgs] as const
}

export function getVaultConnectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.vault.connections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vault.connections.get>>['error'], null>,
>(options: Parameters<typeof client.vault.connections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.vault.connections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVaultConnectionsQueryKey>
  >({
    queryKey: getVaultConnectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vault.connections.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVaultConnections<
  TData = Extract<
    Awaited<ReturnType<typeof client.vault.connections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vault.connections.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.vault.connections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVaultConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.vault.connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getVaultConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVaultConnections<
  TData = Extract<
    Awaited<ReturnType<typeof client.vault.connections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vault.connections.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.vault.connections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVaultConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.vault.connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getVaultConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVaultConnectionsUnifiedApiServiceIdQueryKey(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
) {
  return ['vault', '/vault/connections/{unified_api}/{service_id}', params, params2] as const
}

export function getVaultConnectionsUnifiedApiServiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVaultConnectionsUnifiedApiServiceIdQueryKey>
  >({
    queryKey: getVaultConnectionsUnifiedApiServiceIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vault
        .connections(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVaultConnectionsUnifiedApiServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVaultConnectionsUnifiedApiServiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVaultConnectionsUnifiedApiServiceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVaultConnectionsUnifiedApiServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVaultConnectionsUnifiedApiServiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVaultConnectionsUnifiedApiServiceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVaultConnectionsUnifiedApiServiceIdMutationKey() {
  return ['vault', '/vault/connections/{unified_api}/{service_id}', 'POST'] as const
}

export function getPostVaultConnectionsUnifiedApiServiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVaultConnectionsUnifiedApiServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vault.connections(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVaultConnectionsUnifiedApiServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVaultConnectionsUnifiedApiServiceIdMutationOptions<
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

export function getDeleteVaultConnectionsUnifiedApiServiceIdMutationKey() {
  return ['vault', '/vault/connections/{unified_api}/{service_id}', 'DELETE'] as const
}

export function getDeleteVaultConnectionsUnifiedApiServiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVaultConnectionsUnifiedApiServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vault.connections(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVaultConnectionsUnifiedApiServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['delete']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVaultConnectionsUnifiedApiServiceIdMutationOptions<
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

export function getPatchVaultConnectionsUnifiedApiServiceIdMutationKey() {
  return ['vault', '/vault/connections/{unified_api}/{service_id}', 'PATCH'] as const
}

export function getPatchVaultConnectionsUnifiedApiServiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['patch']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVaultConnectionsUnifiedApiServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vault.connections(params)(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchVaultConnectionsUnifiedApiServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['patch']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchVaultConnectionsUnifiedApiServiceIdMutationOptions<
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

export function getPostVaultConnectionsUnifiedApiServiceIdImportMutationKey() {
  return ['vault', '/vault/connections/{unified_api}/{service_id}/import', 'POST'] as const
}

export function getPostVaultConnectionsUnifiedApiServiceIdImportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['import']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['import']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['import']['post']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.vault.connections>>['import']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVaultConnectionsUnifiedApiServiceIdImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vault
        .connections(params)(params2)
        .import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVaultConnectionsUnifiedApiServiceIdImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['import']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['import']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.vault.connections>>['import']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.vault.connections>>['import']['post']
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
  const mutationDefaults = getPostVaultConnectionsUnifiedApiServiceIdImportMutationOptions<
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

export function getPostVaultConnectionsUnifiedApiServiceIdTokenMutationKey() {
  return ['vault', '/vault/connections/{unified_api}/{service_id}/token', 'POST'] as const
}

export function getPostVaultConnectionsUnifiedApiServiceIdTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['token']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>['token']['post']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.vault.connections>>['token']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVaultConnectionsUnifiedApiServiceIdTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vault
        .connections(params)(params2)
        .token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVaultConnectionsUnifiedApiServiceIdToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>['token']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.vault.connections>>['token']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.vault.connections>>['token']['post']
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
  const mutationDefaults = getPostVaultConnectionsUnifiedApiServiceIdTokenMutationOptions<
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

export function getVaultConnectionsUnifiedApiServiceIdResourceConfigQueryKey(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>>[0],
) {
  return [
    'vault',
    '/vault/connections/{unified_api}/{service_id}/{resource}/config',
    params,
    params2,
    params3,
  ] as const
}

export function getVaultConnectionsUnifiedApiServiceIdResourceConfigQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>>[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVaultConnectionsUnifiedApiServiceIdResourceConfigQueryKey>
  >({
    queryKey: getVaultConnectionsUnifiedApiServiceIdResourceConfigQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vault
        .connections(params)(params2)(params3)
        .config.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVaultConnectionsUnifiedApiServiceIdResourceConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVaultConnectionsUnifiedApiServiceIdResourceConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVaultConnectionsUnifiedApiServiceIdResourceConfigQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVaultConnectionsUnifiedApiServiceIdResourceConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVaultConnectionsUnifiedApiServiceIdResourceConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVaultConnectionsUnifiedApiServiceIdResourceConfigQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchVaultConnectionsUnifiedApiServiceIdResourceConfigMutationKey() {
  return [
    'vault',
    '/vault/connections/{unified_api}/{service_id}/{resource}/config',
    'PATCH',
  ] as const
}

export function getPatchVaultConnectionsUnifiedApiServiceIdResourceConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['patch']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVaultConnectionsUnifiedApiServiceIdResourceConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vault
        .connections(params)(params2)(params3)
        .config.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchVaultConnectionsUnifiedApiServiceIdResourceConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vault.connections>[0],
  params2: Parameters<ReturnType<typeof client.vault.connections>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vault.connections>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['patch']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.vault.connections>>>['config']['patch']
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
  const mutationDefaults = getPatchVaultConnectionsUnifiedApiServiceIdResourceConfigMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVaultConsumersQueryKey(
  options: Parameters<typeof client.vault.consumers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vault', '/vault/consumers', keyArgs] as const
}

export function getVaultConsumersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.vault.consumers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vault.consumers.get>>['error'], null>,
>(options: Parameters<typeof client.vault.consumers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.vault.consumers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVaultConsumersQueryKey>
  >({
    queryKey: getVaultConsumersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vault.consumers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVaultConsumers<
  TData = Extract<Awaited<ReturnType<typeof client.vault.consumers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vault.consumers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.vault.consumers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVaultConsumersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.vault.consumers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getVaultConsumersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVaultConsumers<
  TData = Extract<Awaited<ReturnType<typeof client.vault.consumers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vault.consumers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.vault.consumers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVaultConsumersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.vault.consumers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getVaultConsumersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostVaultConsumersMutationKey() {
  return ['vault', '/vault/consumers', 'POST'] as const
}

export function getPostVaultConsumersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.vault.consumers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.vault.consumers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.vault.consumers.post>[0]
      options: Parameters<typeof client.vault.consumers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVaultConsumersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vault.consumers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVaultConsumers<
  TError = Exclude<Awaited<ReturnType<typeof client.vault.consumers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.vault.consumers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.vault.consumers.post>[0]
          options: Parameters<typeof client.vault.consumers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVaultConsumersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVaultConsumersConsumerIdQueryKey(
  params: Parameters<typeof client.vault.consumers>[0],
) {
  return ['vault', '/vault/consumers/{consumer_id}', params] as const
}

export function getVaultConsumersConsumerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.consumers>[0],
  options: Parameters<ReturnType<typeof client.vault.consumers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVaultConsumersConsumerIdQueryKey>
  >({
    queryKey: getVaultConsumersConsumerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vault
        .consumers(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVaultConsumersConsumerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.consumers>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVaultConsumersConsumerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.vault.consumers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVaultConsumersConsumerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVaultConsumersConsumerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.consumers>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVaultConsumersConsumerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.vault.consumers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVaultConsumersConsumerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteVaultConsumersConsumerIdMutationKey() {
  return ['vault', '/vault/consumers/{consumer_id}', 'DELETE'] as const
}

export function getDeleteVaultConsumersConsumerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.vault.consumers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.vault.consumers>['delete']>[0]
      options: Parameters<ReturnType<typeof client.vault.consumers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVaultConsumersConsumerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vault.consumers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVaultConsumersConsumerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vault.consumers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.vault.consumers>['delete']>[0]
          options: Parameters<ReturnType<typeof client.vault.consumers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVaultConsumersConsumerIdMutationOptions<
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

export function getPatchVaultConsumersConsumerIdMutationKey() {
  return ['vault', '/vault/consumers/{consumer_id}', 'PATCH'] as const
}

export function getPatchVaultConsumersConsumerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.vault.consumers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.vault.consumers>['patch']>[0]
      options: Parameters<ReturnType<typeof client.vault.consumers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVaultConsumersConsumerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vault.consumers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchVaultConsumersConsumerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vault.consumers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.vault.consumers>['patch']>[0]
          options: Parameters<ReturnType<typeof client.vault.consumers>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchVaultConsumersConsumerIdMutationOptions<TError, TOnMutateResult>(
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

export function getVaultConsumersConsumerIdStatsQueryKey(
  params: Parameters<typeof client.vault.consumers>[0],
  options: Parameters<ReturnType<typeof client.vault.consumers>['stats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vault', '/vault/consumers/{consumer_id}/stats', params, keyArgs] as const
}

export function getVaultConsumersConsumerIdStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.consumers>[0],
  options: Parameters<ReturnType<typeof client.vault.consumers>['stats']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['stats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVaultConsumersConsumerIdStatsQueryKey>
  >({
    queryKey: getVaultConsumersConsumerIdStatsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vault
        .consumers(params)
        .stats.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVaultConsumersConsumerIdStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.consumers>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['stats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVaultConsumersConsumerIdStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.vault.consumers>['stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVaultConsumersConsumerIdStatsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVaultConsumersConsumerIdStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.consumers>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vault.consumers>['stats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVaultConsumersConsumerIdStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.vault.consumers>['stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVaultConsumersConsumerIdStatsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getVaultLogsQueryKey(options: Parameters<typeof client.vault.logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vault', '/vault/logs', keyArgs] as const
}

export function getVaultLogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.vault.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vault.logs.get>>['error'], null>,
>(options: Parameters<typeof client.vault.logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.vault.logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVaultLogsQueryKey>
  >({
    queryKey: getVaultLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vault.logs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVaultLogs<
  TData = Extract<Awaited<ReturnType<typeof client.vault.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vault.logs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.vault.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVaultLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.vault.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getVaultLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVaultLogs<
  TData = Extract<Awaited<ReturnType<typeof client.vault.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vault.logs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.vault.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVaultLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.vault.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getVaultLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVaultRevokeServiceIdApplicationIdQueryKey(
  params: Parameters<typeof client.vault.revoke>[0],
  params2: Parameters<ReturnType<typeof client.vault.revoke>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vault', '/vault/revoke/{service_id}/{application_id}', params, params2, keyArgs] as const
}

export function getVaultRevokeServiceIdApplicationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.revoke>[0],
  params2: Parameters<ReturnType<typeof client.vault.revoke>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVaultRevokeServiceIdApplicationIdQueryKey>
  >({
    queryKey: getVaultRevokeServiceIdApplicationIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vault
        .revoke(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVaultRevokeServiceIdApplicationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.revoke>[0],
  params2: Parameters<ReturnType<typeof client.vault.revoke>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVaultRevokeServiceIdApplicationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVaultRevokeServiceIdApplicationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVaultRevokeServiceIdApplicationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vault.revoke>[0],
  params2: Parameters<ReturnType<typeof client.vault.revoke>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVaultRevokeServiceIdApplicationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.vault.revoke>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVaultRevokeServiceIdApplicationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVaultSessionsMutationKey() {
  return ['vault', '/vault/sessions', 'POST'] as const
}

export function getPostVaultSessionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.vault.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.vault.sessions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.vault.sessions.post>[0]
      options: Parameters<typeof client.vault.sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVaultSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vault.sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVaultSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.vault.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.vault.sessions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.vault.sessions.post>[0]
          options: Parameters<typeof client.vault.sessions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVaultSessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
