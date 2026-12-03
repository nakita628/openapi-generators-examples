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

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiAssetsMutationKey() {
  return ['api', '/api/assets', 'POST'] as const
}

export function getPostApiAssetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.assets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.assets.post>[0]
      options?: Parameters<typeof client.api.assets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.assets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.assets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.assets.post>[0]
          options?: Parameters<typeof client.api.assets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAssetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAssetsUuidQueryKey(params: Parameters<typeof client.api.assets>[0]) {
  return ['api', '/api/assets/{uuid}', params] as const
}

export function getApiAssetsUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.assets>[0],
  options?: Parameters<ReturnType<typeof client.api.assets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAssetsUuidQueryKey>
  >({
    queryKey: getApiAssetsUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .assets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiAssetsUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.assets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAssetsUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAssetsUuidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAssetsUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.assets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAssetsUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAssetsUuidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiAssetsUuidMutationKey() {
  return ['api', '/api/assets/{uuid}', 'DELETE'] as const
}

export function getDeleteApiAssetsUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.assets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.assets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.assets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAssetsUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.assets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiAssetsUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.assets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.assets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.assets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.assets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiAssetsUuidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAuthAccessTokensQueryKey(
  options?: Parameters<typeof client.api.auth.access_tokens.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/auth/access_tokens', keyArgs] as const
}

export function getApiAuthAccessTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.auth.access_tokens.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.access_tokens.get>>['error'], null>,
>(options?: Parameters<typeof client.api.auth.access_tokens.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.auth.access_tokens.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAuthAccessTokensQueryKey>
  >({
    queryKey: getApiAuthAccessTokensQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.auth.access_tokens.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiAuthAccessTokens<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.auth.access_tokens.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.access_tokens.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.auth.access_tokens.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAuthAccessTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.auth.access_tokens.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAuthAccessTokensQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAuthAccessTokens<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.auth.access_tokens.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.access_tokens.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.auth.access_tokens.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAuthAccessTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.auth.access_tokens.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAuthAccessTokensQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiAuthAccessTokensMutationKey() {
  return ['api', '/api/auth/access_tokens', 'POST'] as const
}

export function getPostApiAuthAccessTokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.access_tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.auth.access_tokens.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.auth.access_tokens.post>[0]
      options?: Parameters<typeof client.api.auth.access_tokens.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthAccessTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auth.access_tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAuthAccessTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.access_tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.auth.access_tokens.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.auth.access_tokens.post>[0]
          options?: Parameters<typeof client.api.auth.access_tokens.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAuthAccessTokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAuthAccessTokensIdQueryKey(
  params: Parameters<typeof client.api.auth.access_tokens>[0],
) {
  return ['api', '/api/auth/access_tokens/{id}', params] as const
}

export function getApiAuthAccessTokensIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.auth.access_tokens>[0],
  options?: Parameters<ReturnType<typeof client.api.auth.access_tokens>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAuthAccessTokensIdQueryKey>
  >({
    queryKey: getApiAuthAccessTokensIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.auth
        .access_tokens(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiAuthAccessTokensId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.auth.access_tokens>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAuthAccessTokensIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.auth.access_tokens>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiAuthAccessTokensIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiAuthAccessTokensId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.auth.access_tokens>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAuthAccessTokensIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.auth.access_tokens>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiAuthAccessTokensIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiAuthAccessTokensIdMutationKey() {
  return ['api', '/api/auth/access_tokens/{id}', 'DELETE'] as const
}

export function getDeleteApiAuthAccessTokensIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.auth.access_tokens>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.auth.access_tokens>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.auth.access_tokens>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAuthAccessTokensIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auth.access_tokens(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiAuthAccessTokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.auth.access_tokens>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.auth.access_tokens>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.auth.access_tokens>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiAuthAccessTokensIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiAuthAccessTokensIdMutationKey() {
  return ['api', '/api/auth/access_tokens/{id}', 'PATCH'] as const
}

export function getPatchApiAuthAccessTokensIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.auth.access_tokens>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.auth.access_tokens>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.auth.access_tokens>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiAuthAccessTokensIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auth.access_tokens(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiAuthAccessTokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.auth.access_tokens>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.auth.access_tokens>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.auth.access_tokens>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.auth.access_tokens>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiAuthAccessTokensIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiAuthAccessTokensSelfQueryKey() {
  return ['api', '/api/auth/access_tokens/self'] as const
}

export function getApiAuthAccessTokensSelfQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.auth.access_tokens.self.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.auth.access_tokens.self.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.auth.access_tokens.self.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.auth.access_tokens.self.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAuthAccessTokensSelfQueryKey>
  >({
    queryKey: getApiAuthAccessTokensSelfQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.auth.access_tokens.self.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiAuthAccessTokensSelf<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.auth.access_tokens.self.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.auth.access_tokens.self.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.auth.access_tokens.self.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAuthAccessTokensSelfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.auth.access_tokens.self.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAuthAccessTokensSelfQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAuthAccessTokensSelf<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.auth.access_tokens.self.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.auth.access_tokens.self.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.auth.access_tokens.self.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAuthAccessTokensSelfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.auth.access_tokens.self.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAuthAccessTokensSelfQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiAuthLoginMutationKey() {
  return ['api', '/api/auth/login', 'POST'] as const
}

export function getPostApiAuthLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.auth.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.auth.login.post>[0]
      options?: Parameters<typeof client.api.auth.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auth.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAuthLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.auth.login.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.auth.login.post>[0]
          options?: Parameters<typeof client.api.auth.login.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAuthLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiAuthLogoutMutationKey() {
  return ['api', '/api/auth/logout', 'POST'] as const
}

export function getPostApiAuthLogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.auth.logout.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.auth.logout.post>[0]
      options?: Parameters<typeof client.api.auth.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auth.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAuthLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.auth.logout.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.auth.logout.post>[0]
          options?: Parameters<typeof client.api.auth.logout.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAuthLogoutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiAuthPasswordChangeMutationKey() {
  return ['api', '/api/auth/password/change', 'POST'] as const
}

export function getPostApiAuthPasswordChangeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.password.change.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.auth.password.change.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.auth.password.change.post>[0]
      options?: Parameters<typeof client.api.auth.password.change.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthPasswordChangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auth.password.change.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAuthPasswordChange<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.password.change.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.auth.password.change.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.auth.password.change.post>[0]
          options?: Parameters<typeof client.api.auth.password.change.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAuthPasswordChangeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiAuthPasswordResetMutationKey() {
  return ['api', '/api/auth/password/reset', 'POST'] as const
}

export function getPostApiAuthPasswordResetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.password.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.auth.password.reset.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.auth.password.reset.post>[0]
      options?: Parameters<typeof client.api.auth.password.reset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthPasswordResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auth.password.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAuthPasswordReset<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.password.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.auth.password.reset.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.auth.password.reset.post>[0]
          options?: Parameters<typeof client.api.auth.password.reset.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAuthPasswordResetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiAuthPasswordResetConfirmMutationKey() {
  return ['api', '/api/auth/password/reset/confirm', 'POST'] as const
}

export function getPostApiAuthPasswordResetConfirmMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.auth.password.reset.confirm.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.auth.password.reset.confirm.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.auth.password.reset.confirm.post>[0]
      options?: Parameters<typeof client.api.auth.password.reset.confirm.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthPasswordResetConfirmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auth.password.reset.confirm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAuthPasswordResetConfirm<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.auth.password.reset.confirm.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.auth.password.reset.confirm.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.auth.password.reset.confirm.post>[0]
          options?: Parameters<typeof client.api.auth.password.reset.confirm.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAuthPasswordResetConfirmMutationOptions<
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

export function getPostApiAuthRegisterMutationKey() {
  return ['api', '/api/auth/register', 'POST'] as const
}

export function getPostApiAuthRegisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.auth.register.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.auth.register.post>[0]
      options?: Parameters<typeof client.api.auth.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.auth.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAuthRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.auth.register.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.auth.register.post>[0]
          options?: Parameters<typeof client.api.auth.register.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAuthRegisterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAuthRulesQueryKey() {
  return ['api', '/api/auth/rules'] as const
}

export function getApiAuthRulesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.auth.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.rules.get>>['error'], null>,
>(options?: Parameters<typeof client.api.auth.rules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.auth.rules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAuthRulesQueryKey>
  >({
    queryKey: getApiAuthRulesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.auth.rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiAuthRules<
  TData = Extract<Awaited<ReturnType<typeof client.api.auth.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.rules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.auth.rules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAuthRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.auth.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAuthRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAuthRules<
  TData = Extract<Awaited<ReturnType<typeof client.api.auth.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.rules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.auth.rules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAuthRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.auth.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAuthRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiCloudstoragesQueryKey(
  options?: Parameters<typeof client.api.cloudstorages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/cloudstorages', keyArgs] as const
}

export function getApiCloudstoragesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.cloudstorages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cloudstorages.get>>['error'], null>,
>(options?: Parameters<typeof client.api.cloudstorages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.cloudstorages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiCloudstoragesQueryKey>
  >({
    queryKey: getApiCloudstoragesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.cloudstorages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiCloudstorages<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.cloudstorages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cloudstorages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.cloudstorages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCloudstoragesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.cloudstorages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiCloudstoragesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiCloudstorages<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.cloudstorages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.cloudstorages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.cloudstorages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCloudstoragesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.cloudstorages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiCloudstoragesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiCloudstoragesMutationKey() {
  return ['api', '/api/cloudstorages', 'POST'] as const
}

export function getPostApiCloudstoragesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cloudstorages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.cloudstorages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.cloudstorages.post>[0]
      options?: Parameters<typeof client.api.cloudstorages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCloudstoragesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cloudstorages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiCloudstorages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cloudstorages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.cloudstorages.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.cloudstorages.post>[0]
          options?: Parameters<typeof client.api.cloudstorages.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCloudstoragesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiCloudstoragesIdQueryKey(
  params: Parameters<typeof client.api.cloudstorages>[0],
) {
  return ['api', '/api/cloudstorages/{id}', params] as const
}

export function getApiCloudstoragesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cloudstorages>[0],
  options?: Parameters<ReturnType<typeof client.api.cloudstorages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCloudstoragesIdQueryKey>
  >({
    queryKey: getApiCloudstoragesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .cloudstorages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiCloudstoragesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cloudstorages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCloudstoragesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cloudstorages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiCloudstoragesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiCloudstoragesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cloudstorages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCloudstoragesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cloudstorages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiCloudstoragesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiCloudstoragesIdMutationKey() {
  return ['api', '/api/cloudstorages/{id}', 'DELETE'] as const
}

export function getDeleteApiCloudstoragesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cloudstorages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.cloudstorages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.cloudstorages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCloudstoragesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cloudstorages(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiCloudstoragesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.cloudstorages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.cloudstorages>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.cloudstorages>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCloudstoragesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiCloudstoragesIdMutationKey() {
  return ['api', '/api/cloudstorages/{id}', 'PATCH'] as const
}

export function getPatchApiCloudstoragesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.cloudstorages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.cloudstorages>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.cloudstorages>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiCloudstoragesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.cloudstorages(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiCloudstoragesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.cloudstorages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.cloudstorages>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.cloudstorages>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiCloudstoragesIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiCloudstoragesIdActionsQueryKey(
  params: Parameters<typeof client.api.cloudstorages>[0],
) {
  return ['api', '/api/cloudstorages/{id}/actions', params] as const
}

export function getApiCloudstoragesIdActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cloudstorages>[0],
  options?: Parameters<ReturnType<typeof client.api.cloudstorages>['actions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['actions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCloudstoragesIdActionsQueryKey>
  >({
    queryKey: getApiCloudstoragesIdActionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .cloudstorages(params)
        .actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiCloudstoragesIdActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cloudstorages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCloudstoragesIdActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cloudstorages>['actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiCloudstoragesIdActionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCloudstoragesIdActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cloudstorages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCloudstoragesIdActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cloudstorages>['actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiCloudstoragesIdActionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiCloudstoragesIdContentV2QueryKey(
  params: Parameters<typeof client.api.cloudstorages>[0],
  options?: Parameters<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/cloudstorages/{id}/content-v2', params, keyArgs] as const
}

export function getApiCloudstoragesIdContentV2QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cloudstorages>[0],
  options?: Parameters<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCloudstoragesIdContentV2QueryKey>
  >({
    queryKey: getApiCloudstoragesIdContentV2QueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .cloudstorages(params)
        ['content-v2'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiCloudstoragesIdContentV2<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cloudstorages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCloudstoragesIdContentV2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiCloudstoragesIdContentV2QueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCloudstoragesIdContentV2<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cloudstorages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCloudstoragesIdContentV2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cloudstorages>['content-v2']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiCloudstoragesIdContentV2QueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiCloudstoragesIdPreviewQueryKey(
  params: Parameters<typeof client.api.cloudstorages>[0],
) {
  return ['api', '/api/cloudstorages/{id}/preview', params] as const
}

export function getApiCloudstoragesIdPreviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['preview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cloudstorages>[0],
  options?: Parameters<ReturnType<typeof client.api.cloudstorages>['preview']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['preview']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCloudstoragesIdPreviewQueryKey>
  >({
    queryKey: getApiCloudstoragesIdPreviewQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .cloudstorages(params)
        .preview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiCloudstoragesIdPreview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['preview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cloudstorages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['preview']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCloudstoragesIdPreviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cloudstorages>['preview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiCloudstoragesIdPreviewQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCloudstoragesIdPreview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['preview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cloudstorages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['preview']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCloudstoragesIdPreviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cloudstorages>['preview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiCloudstoragesIdPreviewQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiCloudstoragesIdStatusQueryKey(
  params: Parameters<typeof client.api.cloudstorages>[0],
) {
  return ['api', '/api/cloudstorages/{id}/status', params] as const
}

export function getApiCloudstoragesIdStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cloudstorages>[0],
  options?: Parameters<ReturnType<typeof client.api.cloudstorages>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCloudstoragesIdStatusQueryKey>
  >({
    queryKey: getApiCloudstoragesIdStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .cloudstorages(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiCloudstoragesIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cloudstorages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCloudstoragesIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cloudstorages>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiCloudstoragesIdStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCloudstoragesIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.cloudstorages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.cloudstorages>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCloudstoragesIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.cloudstorages>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiCloudstoragesIdStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiCommentsQueryKey(options?: Parameters<typeof client.api.comments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/comments', keyArgs] as const
}

export function getApiCommentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.comments.get>>['error'], null>,
>(options?: Parameters<typeof client.api.comments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiCommentsQueryKey>
  >({
    queryKey: getApiCommentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.comments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiComments<
  TData = Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.comments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.comments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiCommentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiComments<
  TData = Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.comments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.comments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiCommentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiCommentsMutationKey() {
  return ['api', '/api/comments', 'POST'] as const
}

export function getPostApiCommentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.comments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.comments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.comments.post>[0]
      options?: Parameters<typeof client.api.comments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiComments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.comments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.comments.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.comments.post>[0]
          options?: Parameters<typeof client.api.comments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCommentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiCommentsIdQueryKey(params: Parameters<typeof client.api.comments>[0]) {
  return ['api', '/api/comments/{id}', params] as const
}

export function getApiCommentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.comments>[0],
  options?: Parameters<ReturnType<typeof client.api.comments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCommentsIdQueryKey>
  >({
    queryKey: getApiCommentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .comments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiCommentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.comments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCommentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.comments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiCommentsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiCommentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.comments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.comments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCommentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.comments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiCommentsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiCommentsIdMutationKey() {
  return ['api', '/api/comments/{id}', 'DELETE'] as const
}

export function getDeleteApiCommentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.comments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.comments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.comments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCommentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.comments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiCommentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.comments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.comments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.comments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCommentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiCommentsIdMutationKey() {
  return ['api', '/api/comments/{id}', 'PATCH'] as const
}

export function getPatchApiCommentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.comments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.comments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.comments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiCommentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.comments(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiCommentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.comments>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.comments>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.comments>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiCommentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiConsensusMergesMutationKey() {
  return ['api', '/api/consensus/merges', 'POST'] as const
}

export function getPostApiConsensusMergesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.consensus.merges.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.consensus.merges.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.consensus.merges.post>[0]
      options?: Parameters<typeof client.api.consensus.merges.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiConsensusMergesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.consensus.merges.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiConsensusMerges<
  TError = Exclude<Awaited<ReturnType<typeof client.api.consensus.merges.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.consensus.merges.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.consensus.merges.post>[0]
          options?: Parameters<typeof client.api.consensus.merges.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiConsensusMergesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiConsensusSettingsQueryKey(
  options?: Parameters<typeof client.api.consensus.settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/consensus/settings', keyArgs] as const
}

export function getApiConsensusSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.consensus.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.consensus.settings.get>>['error'], null>,
>(options?: Parameters<typeof client.api.consensus.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.consensus.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiConsensusSettingsQueryKey>
  >({
    queryKey: getApiConsensusSettingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.consensus.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiConsensusSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.consensus.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.consensus.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.consensus.settings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiConsensusSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.consensus.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiConsensusSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiConsensusSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.consensus.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.consensus.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.consensus.settings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiConsensusSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.consensus.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiConsensusSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiConsensusSettingsIdQueryKey(
  params: Parameters<typeof client.api.consensus.settings>[0],
) {
  return ['api', '/api/consensus/settings/{id}', params] as const
}

export function getApiConsensusSettingsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.consensus.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consensus.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.consensus.settings>[0],
  options?: Parameters<ReturnType<typeof client.api.consensus.settings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.consensus.settings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiConsensusSettingsIdQueryKey>
  >({
    queryKey: getApiConsensusSettingsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.consensus
        .settings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiConsensusSettingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.consensus.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consensus.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.consensus.settings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.consensus.settings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiConsensusSettingsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.consensus.settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiConsensusSettingsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiConsensusSettingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.consensus.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consensus.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.consensus.settings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.consensus.settings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiConsensusSettingsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.consensus.settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiConsensusSettingsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiConsensusSettingsIdMutationKey() {
  return ['api', '/api/consensus/settings/{id}', 'PATCH'] as const
}

export function getPatchApiConsensusSettingsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consensus.settings>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.consensus.settings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.consensus.settings>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.consensus.settings>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.consensus.settings>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiConsensusSettingsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.consensus.settings(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiConsensusSettingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consensus.settings>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.consensus.settings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.consensus.settings>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.consensus.settings>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.consensus.settings>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiConsensusSettingsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiEventsQueryKey(options?: Parameters<typeof client.api.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/events', keyArgs] as const
}

export function getApiEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.get>>['error'], null>,
>(options?: Parameters<typeof client.api.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiEventsQueryKey>
  >({
    queryKey: getApiEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiEvents<
  TData = Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiEvents<
  TData = Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiEventsMutationKey() {
  return ['api', '/api/events', 'POST'] as const
}

export function getPostApiEventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.events.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.events.post>[0]
      options?: Parameters<typeof client.api.events.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.events.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.events.post>[0]
          options?: Parameters<typeof client.api.events.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiEventsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiEventsExportMutationKey() {
  return ['api', '/api/events/export', 'POST'] as const
}

export function getPostApiEventsExportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.export.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.events.export.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.events.export.post>[0]
      options?: Parameters<typeof client.api.events.export.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEventsExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.events.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEventsExport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.export.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.events.export.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.events.export.post>[0]
          options?: Parameters<typeof client.api.events.export.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiEventsExportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiGrowthQueryKey(options?: Parameters<typeof client.api.growth.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/growth', keyArgs] as const
}

export function getApiGrowthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.growth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.growth.get>>['error'], null>,
>(options?: Parameters<typeof client.api.growth.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.growth.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiGrowthQueryKey>
  >({
    queryKey: getApiGrowthQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.growth.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiGrowth<
  TData = Extract<Awaited<ReturnType<typeof client.api.growth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.growth.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.growth.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiGrowthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.growth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiGrowthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiGrowth<
  TData = Extract<Awaited<ReturnType<typeof client.api.growth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.growth.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.growth.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiGrowthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.growth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiGrowthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiGrowthIdQueryKey(params: Parameters<typeof client.api.growth>[0]) {
  return ['api', '/api/growth/{id}', params] as const
}

export function getApiGrowthIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.growth>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.growth>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.growth>[0],
  options?: Parameters<ReturnType<typeof client.api.growth>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.growth>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiGrowthIdQueryKey>
  >({
    queryKey: getApiGrowthIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .growth(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiGrowthId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.growth>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.growth>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.growth>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.growth>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiGrowthIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.growth>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiGrowthIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiGrowthId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.growth>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.growth>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.growth>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.growth>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiGrowthIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.growth>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiGrowthIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchApiGrowthIdMutationKey() {
  return ['api', '/api/growth/{id}', 'PATCH'] as const
}

export function getPatchApiGrowthIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.growth>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.growth>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.growth>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.growth>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.growth>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiGrowthIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.growth(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiGrowthId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.growth>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.growth>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.growth>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.growth>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.growth>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiGrowthIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiGuidesMutationKey() {
  return ['api', '/api/guides', 'POST'] as const
}

export function getPostApiGuidesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.guides.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.guides.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.guides.post>[0]
      options?: Parameters<typeof client.api.guides.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiGuidesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.guides.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiGuides<
  TError = Exclude<Awaited<ReturnType<typeof client.api.guides.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.guides.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.guides.post>[0]
          options?: Parameters<typeof client.api.guides.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiGuidesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiGuidesIdQueryKey(params: Parameters<typeof client.api.guides>[0]) {
  return ['api', '/api/guides/{id}', params] as const
}

export function getApiGuidesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.guides>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.guides>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.guides>[0],
  options?: Parameters<ReturnType<typeof client.api.guides>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.guides>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiGuidesIdQueryKey>
  >({
    queryKey: getApiGuidesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .guides(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiGuidesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.guides>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.guides>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.guides>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.guides>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiGuidesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.guides>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiGuidesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiGuidesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.guides>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.guides>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.guides>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.guides>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiGuidesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.guides>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiGuidesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiGuidesIdMutationKey() {
  return ['api', '/api/guides/{id}', 'DELETE'] as const
}

export function getDeleteApiGuidesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.guides>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.guides>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.guides>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.guides>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.guides>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiGuidesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.guides(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiGuidesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.guides>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.guides>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.guides>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.guides>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.guides>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiGuidesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiGuidesIdMutationKey() {
  return ['api', '/api/guides/{id}', 'PATCH'] as const
}

export function getPatchApiGuidesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.guides>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.guides>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.guides>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.guides>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.guides>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiGuidesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.guides(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiGuidesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.guides>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.guides>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.guides>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.guides>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.guides>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiGuidesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiInvitationsQueryKey(
  options?: Parameters<typeof client.api.invitations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/invitations', keyArgs] as const
}

export function getApiInvitationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.invitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.invitations.get>>['error'], null>,
>(options?: Parameters<typeof client.api.invitations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.invitations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiInvitationsQueryKey>
  >({
    queryKey: getApiInvitationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.invitations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiInvitations<
  TData = Extract<Awaited<ReturnType<typeof client.api.invitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.invitations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.invitations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.invitations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiInvitationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiInvitations<
  TData = Extract<Awaited<ReturnType<typeof client.api.invitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.invitations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.invitations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.invitations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiInvitationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiInvitationsMutationKey() {
  return ['api', '/api/invitations', 'POST'] as const
}

export function getPostApiInvitationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.invitations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.invitations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.invitations.post>[0]
      options?: Parameters<typeof client.api.invitations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiInvitationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.invitations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiInvitations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.invitations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.invitations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.invitations.post>[0]
          options?: Parameters<typeof client.api.invitations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiInvitationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiInvitationsKeyQueryKey(params: Parameters<typeof client.api.invitations>[0]) {
  return ['api', '/api/invitations/{key}', params] as const
}

export function getApiInvitationsKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.invitations>[0],
  options?: Parameters<ReturnType<typeof client.api.invitations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.invitations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiInvitationsKeyQueryKey>
  >({
    queryKey: getApiInvitationsKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .invitations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiInvitationsKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.invitations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.invitations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInvitationsKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.invitations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiInvitationsKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiInvitationsKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.invitations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.invitations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInvitationsKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.invitations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiInvitationsKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiInvitationsKeyMutationKey() {
  return ['api', '/api/invitations/{key}', 'DELETE'] as const
}

export function getDeleteApiInvitationsKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.invitations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.invitations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.invitations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.invitations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiInvitationsKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.invitations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiInvitationsKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.invitations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.invitations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.invitations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.invitations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiInvitationsKeyMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiInvitationsKeyAcceptMutationKey() {
  return ['api', '/api/invitations/{key}/accept', 'POST'] as const
}

export function getPostApiInvitationsKeyAcceptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.invitations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.invitations>['accept']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.invitations>['accept']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.invitations>['accept']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiInvitationsKeyAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.invitations(params).accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiInvitationsKeyAccept<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.invitations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.invitations>['accept']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.invitations>['accept']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.invitations>['accept']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiInvitationsKeyAcceptMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiInvitationsKeyDeclineMutationKey() {
  return ['api', '/api/invitations/{key}/decline', 'POST'] as const
}

export function getPostApiInvitationsKeyDeclineMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['decline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.invitations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.invitations>['decline']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.invitations>['decline']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.invitations>['decline']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiInvitationsKeyDeclineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.invitations(params).decline.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiInvitationsKeyDecline<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['decline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.invitations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.invitations>['decline']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.invitations>['decline']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.invitations>['decline']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiInvitationsKeyDeclineMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiInvitationsKeyResendMutationKey() {
  return ['api', '/api/invitations/{key}/resend', 'POST'] as const
}

export function getPostApiInvitationsKeyResendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['resend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.invitations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.invitations>['resend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.invitations>['resend']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.invitations>['resend']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiInvitationsKeyResendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.invitations(params).resend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiInvitationsKeyResend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invitations>['resend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.invitations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.invitations>['resend']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.invitations>['resend']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.invitations>['resend']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiInvitationsKeyResendMutationOptions<TError, TOnMutateResult>(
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

export function getApiIssuesQueryKey(options?: Parameters<typeof client.api.issues.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/issues', keyArgs] as const
}

export function getApiIssuesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.issues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.issues.get>>['error'], null>,
>(options?: Parameters<typeof client.api.issues.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.issues.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiIssuesQueryKey>
  >({
    queryKey: getApiIssuesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.issues.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiIssues<
  TData = Extract<Awaited<ReturnType<typeof client.api.issues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.issues.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.issues.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiIssuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.issues.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiIssuesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiIssues<
  TData = Extract<Awaited<ReturnType<typeof client.api.issues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.issues.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.issues.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiIssuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.issues.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiIssuesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiIssuesMutationKey() {
  return ['api', '/api/issues', 'POST'] as const
}

export function getPostApiIssuesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.issues.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.issues.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.issues.post>[0]
      options?: Parameters<typeof client.api.issues.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiIssuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.issues.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiIssues<
  TError = Exclude<Awaited<ReturnType<typeof client.api.issues.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.issues.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.issues.post>[0]
          options?: Parameters<typeof client.api.issues.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiIssuesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiIssuesIdQueryKey(params: Parameters<typeof client.api.issues>[0]) {
  return ['api', '/api/issues/{id}', params] as const
}

export function getApiIssuesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.issues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.issues>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.issues>[0],
  options?: Parameters<ReturnType<typeof client.api.issues>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.issues>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiIssuesIdQueryKey>
  >({
    queryKey: getApiIssuesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .issues(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiIssuesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.issues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.issues>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.issues>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.issues>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIssuesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.issues>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiIssuesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiIssuesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.issues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.issues>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.issues>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.issues>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiIssuesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.issues>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiIssuesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiIssuesIdMutationKey() {
  return ['api', '/api/issues/{id}', 'DELETE'] as const
}

export function getDeleteApiIssuesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.issues>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.issues>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.issues>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.issues>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.issues>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiIssuesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.issues(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiIssuesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.issues>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.issues>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.issues>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.issues>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.issues>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiIssuesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiIssuesIdMutationKey() {
  return ['api', '/api/issues/{id}', 'PATCH'] as const
}

export function getPatchApiIssuesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.issues>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.issues>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.issues>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.issues>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.issues>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiIssuesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.issues(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiIssuesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.issues>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.issues>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.issues>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.issues>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.issues>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiIssuesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiJobsQueryKey(options?: Parameters<typeof client.api.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/jobs', keyArgs] as const
}

export function getApiJobsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.jobs.get>>['error'], null>,
>(options?: Parameters<typeof client.api.jobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiJobsQueryKey>
  >({
    queryKey: getApiJobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiJobs<
  TData = Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiJobs<
  TData = Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiJobsMutationKey() {
  return ['api', '/api/jobs', 'POST'] as const
}

export function getPostApiJobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.jobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.jobs.post>[0]
      options?: Parameters<typeof client.api.jobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.jobs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.jobs.post>[0]
          options?: Parameters<typeof client.api.jobs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiJobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiJobsIdQueryKey(params: Parameters<typeof client.api.jobs>[0]) {
  return ['api', '/api/jobs/{id}', params] as const
}

export function getApiJobsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: Parameters<ReturnType<typeof client.api.jobs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiJobsIdQueryKey>
  >({
    queryKey: getApiJobsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiJobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJobsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiJobsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiJobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJobsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiJobsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiJobsIdMutationKey() {
  return ['api', '/api/jobs/{id}', 'DELETE'] as const
}

export function getDeleteApiJobsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.jobs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.jobs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiJobsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jobs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiJobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jobs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.jobs>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.jobs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiJobsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiJobsIdMutationKey() {
  return ['api', '/api/jobs/{id}', 'PATCH'] as const
}

export function getPatchApiJobsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.jobs>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.jobs>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.jobs>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiJobsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jobs(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiJobsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.jobs>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jobs>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.jobs>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.jobs>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiJobsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiJobsIdAnnotationsIndexQueryKey(
  params: Parameters<typeof client.api.jobs>[0],
  options?: Parameters<ReturnType<typeof client.api.jobs>['annotations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/jobs/{id}/annotations/', params, keyArgs] as const
}

export function getApiJobsIdAnnotationsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: Parameters<ReturnType<typeof client.api.jobs>['annotations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiJobsIdAnnotationsIndexQueryKey>
  >({
    queryKey: getApiJobsIdAnnotationsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .jobs(params)
        .annotations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiJobsIdAnnotationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJobsIdAnnotationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['annotations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiJobsIdAnnotationsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiJobsIdAnnotationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJobsIdAnnotationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['annotations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiJobsIdAnnotationsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiJobsIdAnnotationsIndexMutationKey() {
  return ['api', '/api/jobs/{id}/annotations/', 'PUT'] as const
}

export function getPutApiJobsIdAnnotationsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.jobs>['annotations']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.jobs>['annotations']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiJobsIdAnnotationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jobs(params).annotations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiJobsIdAnnotationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.jobs>['annotations']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.jobs>['annotations']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiJobsIdAnnotationsIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiJobsIdAnnotationsIndexMutationKey() {
  return ['api', '/api/jobs/{id}/annotations/', 'POST'] as const
}

export function getPostApiJobsIdAnnotationsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.jobs>['annotations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.jobs>['annotations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiJobsIdAnnotationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jobs(params).annotations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiJobsIdAnnotationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.jobs>['annotations']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.jobs>['annotations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiJobsIdAnnotationsIndexMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiJobsIdAnnotationsIndexMutationKey() {
  return ['api', '/api/jobs/{id}/annotations/', 'DELETE'] as const
}

export function getDeleteApiJobsIdAnnotationsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.jobs>['annotations']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.jobs>['annotations']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiJobsIdAnnotationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jobs(params).annotations.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiJobsIdAnnotationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.jobs>['annotations']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.jobs>['annotations']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiJobsIdAnnotationsIndexMutationOptions<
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

export function getPatchApiJobsIdAnnotationsIndexMutationKey() {
  return ['api', '/api/jobs/{id}/annotations/', 'PATCH'] as const
}

export function getPatchApiJobsIdAnnotationsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.jobs>['annotations']['patch']>[0]
      options: Parameters<ReturnType<typeof client.api.jobs>['annotations']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiJobsIdAnnotationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jobs(params).annotations.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiJobsIdAnnotationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jobs>['annotations']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.jobs>['annotations']['patch']>[0]
          options: Parameters<ReturnType<typeof client.api.jobs>['annotations']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiJobsIdAnnotationsIndexMutationOptions<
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

export function getApiJobsIdDataQueryKey(
  params: Parameters<typeof client.api.jobs>[0],
  options: Parameters<ReturnType<typeof client.api.jobs>['data']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/jobs/{id}/data', params, keyArgs] as const
}

export function getApiJobsIdDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options: Parameters<ReturnType<typeof client.api.jobs>['data']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiJobsIdDataQueryKey>
  >({
    queryKey: getApiJobsIdDataQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .jobs(params)
        .data.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiJobsIdData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJobsIdDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.jobs>['data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiJobsIdDataQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiJobsIdData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJobsIdDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.jobs>['data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiJobsIdDataQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiJobsIdDataMetaQueryKey(params: Parameters<typeof client.api.jobs>[0]) {
  return ['api', '/api/jobs/{id}/data/meta', params] as const
}

export function getApiJobsIdDataMetaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['meta']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: Parameters<ReturnType<typeof client.api.jobs>['data']['meta']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['meta']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiJobsIdDataMetaQueryKey>
  >({
    queryKey: getApiJobsIdDataMetaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .jobs(params)
        .data.meta.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiJobsIdDataMeta<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['meta']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['meta']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJobsIdDataMetaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['data']['meta']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiJobsIdDataMetaQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiJobsIdDataMeta<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['meta']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['meta']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJobsIdDataMetaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['data']['meta']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiJobsIdDataMetaQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchApiJobsIdDataMetaMutationKey() {
  return ['api', '/api/jobs/{id}/data/meta', 'PATCH'] as const
}

export function getPatchApiJobsIdDataMetaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['meta']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['meta']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.jobs>['data']['meta']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.jobs>['data']['meta']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiJobsIdDataMetaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jobs(params).data.meta.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiJobsIdDataMeta<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['meta']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jobs>['data']['meta']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.jobs>['data']['meta']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.jobs>['data']['meta']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiJobsIdDataMetaMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiJobsIdDatasetExportMutationKey() {
  return ['api', '/api/jobs/{id}/dataset/export', 'POST'] as const
}

export function getPostApiJobsIdDatasetExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['dataset']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['dataset']['export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.jobs>['dataset']['export']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.jobs>['dataset']['export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiJobsIdDatasetExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jobs(params).dataset.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiJobsIdDatasetExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['dataset']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jobs>['dataset']['export']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.jobs>['dataset']['export']['post']>[0]
          options: Parameters<ReturnType<typeof client.api.jobs>['dataset']['export']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiJobsIdDatasetExportMutationOptions<TError, TOnMutateResult>(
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

export function getApiJobsIdPreviewQueryKey(params: Parameters<typeof client.api.jobs>[0]) {
  return ['api', '/api/jobs/{id}/preview', params] as const
}

export function getApiJobsIdPreviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['preview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: Parameters<ReturnType<typeof client.api.jobs>['preview']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['preview']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiJobsIdPreviewQueryKey>
  >({
    queryKey: getApiJobsIdPreviewQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .jobs(params)
        .preview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiJobsIdPreview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['preview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jobs>['preview']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJobsIdPreviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['preview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiJobsIdPreviewQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiJobsIdPreview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['preview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jobs>['preview']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJobsIdPreviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['preview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiJobsIdPreviewQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiJobsIdValidationLayoutQueryKey(
  params: Parameters<typeof client.api.jobs>[0],
) {
  return ['api', '/api/jobs/{id}/validation_layout', params] as const
}

export function getApiJobsIdValidationLayoutQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['validation_layout']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['validation_layout']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: Parameters<ReturnType<typeof client.api.jobs>['validation_layout']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['validation_layout']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiJobsIdValidationLayoutQueryKey>
  >({
    queryKey: getApiJobsIdValidationLayoutQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .jobs(params)
        .validation_layout.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiJobsIdValidationLayout<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['validation_layout']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['validation_layout']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jobs>['validation_layout']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJobsIdValidationLayoutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['validation_layout']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiJobsIdValidationLayoutQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiJobsIdValidationLayout<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['validation_layout']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['validation_layout']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jobs>['validation_layout']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiJobsIdValidationLayoutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['validation_layout']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiJobsIdValidationLayoutQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiJobsIdValidationLayoutMutationKey() {
  return ['api', '/api/jobs/{id}/validation_layout', 'PATCH'] as const
}

export function getPatchApiJobsIdValidationLayoutMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['validation_layout']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['validation_layout']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.jobs>['validation_layout']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.jobs>['validation_layout']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiJobsIdValidationLayoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jobs(params).validation_layout.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiJobsIdValidationLayout<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['validation_layout']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.jobs>['validation_layout']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.jobs>['validation_layout']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.jobs>['validation_layout']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiJobsIdValidationLayoutMutationOptions<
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

export function getApiLabelsQueryKey(options?: Parameters<typeof client.api.labels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/labels', keyArgs] as const
}

export function getApiLabelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.labels.get>>['error'], null>,
>(options?: Parameters<typeof client.api.labels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.labels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiLabelsQueryKey>
  >({
    queryKey: getApiLabelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLabels<
  TData = Extract<Awaited<ReturnType<typeof client.api.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.labels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.labels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.labels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiLabelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiLabels<
  TData = Extract<Awaited<ReturnType<typeof client.api.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.labels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.labels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.labels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiLabelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiLabelsIdQueryKey(params: Parameters<typeof client.api.labels>[0]) {
  return ['api', '/api/labels/{id}', params] as const
}

export function getApiLabelsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.labels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.labels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.labels>[0],
  options?: Parameters<ReturnType<typeof client.api.labels>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.labels>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLabelsIdQueryKey>
  >({
    queryKey: getApiLabelsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .labels(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLabelsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.labels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.labels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.labels>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.labels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLabelsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.labels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiLabelsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiLabelsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.labels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.labels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.labels>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.labels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLabelsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.labels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiLabelsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiLabelsIdMutationKey() {
  return ['api', '/api/labels/{id}', 'DELETE'] as const
}

export function getDeleteApiLabelsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.labels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.labels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.labels>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.labels>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.labels>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLabelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.labels(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiLabelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.labels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.labels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.labels>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.labels>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.labels>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiLabelsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiLabelsIdMutationKey() {
  return ['api', '/api/labels/{id}', 'PATCH'] as const
}

export function getPatchApiLabelsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.labels>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.labels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.labels>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.labels>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.labels>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiLabelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.labels(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiLabelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.labels>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.labels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.labels>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.labels>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.labels>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiLabelsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiLambdaFunctionsQueryKey() {
  return ['api', '/api/lambda/functions'] as const
}

export function getApiLambdaFunctionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.lambda.functions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lambda.functions.get>>['error'], null>,
>(options?: Parameters<typeof client.api.lambda.functions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.lambda.functions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiLambdaFunctionsQueryKey>
  >({
    queryKey: getApiLambdaFunctionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.lambda.functions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLambdaFunctions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.lambda.functions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lambda.functions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.lambda.functions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLambdaFunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.lambda.functions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiLambdaFunctionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiLambdaFunctions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.lambda.functions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lambda.functions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.lambda.functions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLambdaFunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.lambda.functions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiLambdaFunctionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiLambdaFunctionsFuncIdQueryKey(
  params: Parameters<typeof client.api.lambda.functions>[0],
) {
  return ['api', '/api/lambda/functions/{func_id}', params] as const
}

export function getApiLambdaFunctionsFuncIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.functions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.functions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.lambda.functions>[0],
  options?: Parameters<ReturnType<typeof client.api.lambda.functions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lambda.functions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLambdaFunctionsFuncIdQueryKey>
  >({
    queryKey: getApiLambdaFunctionsFuncIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.lambda
        .functions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLambdaFunctionsFuncId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.functions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.functions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.lambda.functions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.lambda.functions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLambdaFunctionsFuncIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.lambda.functions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiLambdaFunctionsFuncIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLambdaFunctionsFuncId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.functions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.functions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.lambda.functions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.lambda.functions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLambdaFunctionsFuncIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.lambda.functions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiLambdaFunctionsFuncIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiLambdaFunctionsFuncIdMutationKey() {
  return ['api', '/api/lambda/functions/{func_id}', 'POST'] as const
}

export function getPostApiLambdaFunctionsFuncIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.functions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.lambda.functions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lambda.functions>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.lambda.functions>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.lambda.functions>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLambdaFunctionsFuncIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.lambda.functions(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLambdaFunctionsFuncId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.functions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.lambda.functions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.lambda.functions>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.lambda.functions>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.lambda.functions>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiLambdaFunctionsFuncIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiLambdaRequestsQueryKey() {
  return ['api', '/api/lambda/requests'] as const
}

export function getApiLambdaRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.lambda.requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lambda.requests.get>>['error'], null>,
>(options?: Parameters<typeof client.api.lambda.requests.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.lambda.requests.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiLambdaRequestsQueryKey>
  >({
    queryKey: getApiLambdaRequestsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.lambda.requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLambdaRequests<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.lambda.requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lambda.requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.lambda.requests.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLambdaRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.lambda.requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiLambdaRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiLambdaRequests<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.lambda.requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lambda.requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.lambda.requests.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLambdaRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.lambda.requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiLambdaRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiLambdaRequestsMutationKey() {
  return ['api', '/api/lambda/requests', 'POST'] as const
}

export function getPostApiLambdaRequestsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.lambda.requests.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.lambda.requests.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.lambda.requests.post>[0]
      options?: Parameters<typeof client.api.lambda.requests.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLambdaRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.lambda.requests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLambdaRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.api.lambda.requests.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.lambda.requests.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.lambda.requests.post>[0]
          options?: Parameters<typeof client.api.lambda.requests.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiLambdaRequestsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiLambdaRequestsIdQueryKey(
  params: Parameters<typeof client.api.lambda.requests>[0],
) {
  return ['api', '/api/lambda/requests/{id}', params] as const
}

export function getApiLambdaRequestsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.lambda.requests>[0],
  options?: Parameters<ReturnType<typeof client.api.lambda.requests>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lambda.requests>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLambdaRequestsIdQueryKey>
  >({
    queryKey: getApiLambdaRequestsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.lambda
        .requests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLambdaRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.lambda.requests>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.lambda.requests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLambdaRequestsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.lambda.requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiLambdaRequestsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLambdaRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.lambda.requests>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.lambda.requests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLambdaRequestsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.lambda.requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiLambdaRequestsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiLambdaRequestsIdMutationKey() {
  return ['api', '/api/lambda/requests/{id}', 'DELETE'] as const
}

export function getDeleteApiLambdaRequestsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.requests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.lambda.requests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lambda.requests>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.lambda.requests>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.lambda.requests>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLambdaRequestsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.lambda.requests(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiLambdaRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lambda.requests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.lambda.requests>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.lambda.requests>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.lambda.requests>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.lambda.requests>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiLambdaRequestsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiMembershipsQueryKey(
  options?: Parameters<typeof client.api.memberships.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/memberships', keyArgs] as const
}

export function getApiMembershipsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.memberships.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.memberships.get>>['error'], null>,
>(options?: Parameters<typeof client.api.memberships.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.memberships.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiMembershipsQueryKey>
  >({
    queryKey: getApiMembershipsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.memberships.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiMemberships<
  TData = Extract<Awaited<ReturnType<typeof client.api.memberships.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.memberships.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.memberships.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.memberships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiMembershipsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiMemberships<
  TData = Extract<Awaited<ReturnType<typeof client.api.memberships.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.memberships.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.memberships.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.memberships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiMembershipsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiMembershipsIdQueryKey(params: Parameters<typeof client.api.memberships>[0]) {
  return ['api', '/api/memberships/{id}', params] as const
}

export function getApiMembershipsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.memberships>[0],
  options?: Parameters<ReturnType<typeof client.api.memberships>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.memberships>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMembershipsIdQueryKey>
  >({
    queryKey: getApiMembershipsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .memberships(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiMembershipsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.memberships>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.memberships>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembershipsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.memberships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiMembershipsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiMembershipsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.memberships>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.memberships>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMembershipsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.memberships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiMembershipsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiMembershipsIdMutationKey() {
  return ['api', '/api/memberships/{id}', 'DELETE'] as const
}

export function getDeleteApiMembershipsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memberships>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.memberships>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.memberships>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.memberships>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.memberships>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiMembershipsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.memberships(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiMembershipsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memberships>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.memberships>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.memberships>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.memberships>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.memberships>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiMembershipsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiMembershipsIdMutationKey() {
  return ['api', '/api/memberships/{id}', 'PATCH'] as const
}

export function getPatchApiMembershipsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memberships>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.memberships>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.memberships>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.memberships>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.memberships>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiMembershipsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.memberships(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiMembershipsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.memberships>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.memberships>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.memberships>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.memberships>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.memberships>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiMembershipsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiOrganizationsQueryKey(
  options?: Parameters<typeof client.api.organizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/organizations', keyArgs] as const
}

export function getApiOrganizationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.organizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.organizations.get>>['error'], null>,
>(options?: Parameters<typeof client.api.organizations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.organizations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiOrganizationsQueryKey>
  >({
    queryKey: getApiOrganizationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.organizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiOrganizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.organizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.organizations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiOrganizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiOrganizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.organizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.organizations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiOrganizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiOrganizationsMutationKey() {
  return ['api', '/api/organizations', 'POST'] as const
}

export function getPostApiOrganizationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.organizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.organizations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.organizations.post>[0]
      options?: Parameters<typeof client.api.organizations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOrganizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.organizations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.organizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.organizations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.organizations.post>[0]
          options?: Parameters<typeof client.api.organizations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiOrganizationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiOrganizationsIdQueryKey(
  params: Parameters<typeof client.api.organizations>[0],
) {
  return ['api', '/api/organizations/{id}', params] as const
}

export function getApiOrganizationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: Parameters<ReturnType<typeof client.api.organizations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiOrganizationsIdQueryKey>
  >({
    queryKey: getApiOrganizationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .organizations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiOrganizationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOrganizationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiOrganizationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiOrganizationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.organizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOrganizationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiOrganizationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiOrganizationsIdMutationKey() {
  return ['api', '/api/organizations/{id}', 'DELETE'] as const
}

export function getDeleteApiOrganizationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.organizations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.organizations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.organizations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiOrganizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.organizations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiOrganizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.organizations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.organizations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.organizations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiOrganizationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiOrganizationsIdMutationKey() {
  return ['api', '/api/organizations/{id}', 'PATCH'] as const
}

export function getPatchApiOrganizationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.organizations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.organizations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.organizations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiOrganizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.organizations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiOrganizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.organizations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.organizations>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.organizations>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.organizations>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiOrganizationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiProjectsQueryKey(options?: Parameters<typeof client.api.projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/projects', keyArgs] as const
}

export function getApiProjectsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.projects.get>>['error'], null>,
>(options?: Parameters<typeof client.api.projects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.projects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiProjectsQueryKey>
  >({
    queryKey: getApiProjectsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiProjects<
  TData = Extract<Awaited<ReturnType<typeof client.api.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiProjects<
  TData = Extract<Awaited<ReturnType<typeof client.api.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiProjectsMutationKey() {
  return ['api', '/api/projects', 'POST'] as const
}

export function getPostApiProjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.projects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.projects.post>[0]
      options?: Parameters<typeof client.api.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.api.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.projects.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.projects.post>[0]
          options?: Parameters<typeof client.api.projects.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiProjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiProjectsIdQueryKey(params: Parameters<typeof client.api.projects>[0]) {
  return ['api', '/api/projects/{id}', params] as const
}

export function getApiProjectsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.projects>[0],
  options?: Parameters<ReturnType<typeof client.api.projects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.projects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiProjectsIdQueryKey>
  >({
    queryKey: getApiProjectsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiProjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiProjectsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiProjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiProjectsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiProjectsIdMutationKey() {
  return ['api', '/api/projects/{id}', 'DELETE'] as const
}

export function getDeleteApiProjectsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.projects>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.projects>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.projects>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiProjectsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.projects(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.projects>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.projects>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.projects>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiProjectsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiProjectsIdMutationKey() {
  return ['api', '/api/projects/{id}', 'PATCH'] as const
}

export function getPatchApiProjectsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.projects>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.projects>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.projects>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiProjectsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.projects(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.projects>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.projects>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.projects>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiProjectsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiProjectsIdBackupExportMutationKey() {
  return ['api', '/api/projects/{id}/backup/export', 'POST'] as const
}

export function getPostApiProjectsIdBackupExportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.projects>['backup']['export']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.projects>['backup']['export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.projects>['backup']['export']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.projects>['backup']['export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiProjectsIdBackupExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.projects(params).backup.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiProjectsIdBackupExport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.projects>['backup']['export']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.projects>['backup']['export']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.projects>['backup']['export']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.projects>['backup']['export']['post']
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
  const mutationDefaults = getPostApiProjectsIdBackupExportMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiProjectsIdDatasetIndexMutationKey() {
  return ['api', '/api/projects/{id}/dataset/', 'POST'] as const
}

export function getPostApiProjectsIdDatasetIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['dataset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.projects>['dataset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.projects>['dataset']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.projects>['dataset']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiProjectsIdDatasetIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.projects(params).dataset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiProjectsIdDatasetIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['dataset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.projects>['dataset']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.projects>['dataset']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.projects>['dataset']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiProjectsIdDatasetIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiProjectsIdDatasetExportMutationKey() {
  return ['api', '/api/projects/{id}/dataset/export', 'POST'] as const
}

export function getPostApiProjectsIdDatasetExportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.projects>['dataset']['export']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.projects>['dataset']['export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.projects>['dataset']['export']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.projects>['dataset']['export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiProjectsIdDatasetExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.projects(params).dataset.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiProjectsIdDatasetExport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.projects>['dataset']['export']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.projects>['dataset']['export']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.projects>['dataset']['export']['post']>[0]
          options: Parameters<
            ReturnType<typeof client.api.projects>['dataset']['export']['post']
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
  const mutationDefaults = getPostApiProjectsIdDatasetExportMutationOptions<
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

export function getApiProjectsIdPreviewQueryKey(params: Parameters<typeof client.api.projects>[0]) {
  return ['api', '/api/projects/{id}/preview', params] as const
}

export function getApiProjectsIdPreviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['preview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.projects>[0],
  options?: Parameters<ReturnType<typeof client.api.projects>['preview']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.projects>['preview']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiProjectsIdPreviewQueryKey>
  >({
    queryKey: getApiProjectsIdPreviewQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .projects(params)
        .preview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiProjectsIdPreview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['preview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.projects>['preview']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProjectsIdPreviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.projects>['preview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiProjectsIdPreviewQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiProjectsIdPreview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.projects>['preview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.projects>['preview']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProjectsIdPreviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.projects>['preview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiProjectsIdPreviewQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiProjectsBackupIndexMutationKey() {
  return ['api', '/api/projects/backup/', 'POST'] as const
}

export function getPostApiProjectsBackupIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.projects.backup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.projects.backup.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.projects.backup.post>[0]
      options?: Parameters<typeof client.api.projects.backup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiProjectsBackupIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.projects.backup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiProjectsBackupIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.projects.backup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.projects.backup.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.projects.backup.post>[0]
          options?: Parameters<typeof client.api.projects.backup.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiProjectsBackupIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiQualityConflictsQueryKey(
  options?: Parameters<typeof client.api.quality.conflicts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/quality/conflicts', keyArgs] as const
}

export function getApiQualityConflictsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.quality.conflicts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.quality.conflicts.get>>['error'], null>,
>(options?: Parameters<typeof client.api.quality.conflicts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.quality.conflicts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiQualityConflictsQueryKey>
  >({
    queryKey: getApiQualityConflictsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.quality.conflicts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiQualityConflicts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.quality.conflicts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.quality.conflicts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.quality.conflicts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiQualityConflictsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.quality.conflicts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiQualityConflictsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiQualityConflicts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.quality.conflicts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.quality.conflicts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.quality.conflicts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiQualityConflictsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.quality.conflicts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiQualityConflictsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiQualityReportsQueryKey(
  options?: Parameters<typeof client.api.quality.reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/quality/reports', keyArgs] as const
}

export function getApiQualityReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.quality.reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.quality.reports.get>>['error'], null>,
>(options?: Parameters<typeof client.api.quality.reports.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.quality.reports.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiQualityReportsQueryKey>
  >({
    queryKey: getApiQualityReportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.quality.reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiQualityReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.quality.reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.quality.reports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.quality.reports.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiQualityReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.quality.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiQualityReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiQualityReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.quality.reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.quality.reports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.quality.reports.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiQualityReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.quality.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiQualityReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiQualityReportsMutationKey() {
  return ['api', '/api/quality/reports', 'POST'] as const
}

export function getPostApiQualityReportsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.quality.reports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.quality.reports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.quality.reports.post>[0]
      options?: Parameters<typeof client.api.quality.reports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiQualityReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.quality.reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiQualityReports<
  TError = Exclude<Awaited<ReturnType<typeof client.api.quality.reports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.quality.reports.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.quality.reports.post>[0]
          options?: Parameters<typeof client.api.quality.reports.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiQualityReportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiQualityReportsIdQueryKey(
  params: Parameters<typeof client.api.quality.reports>[0],
) {
  return ['api', '/api/quality/reports/{id}', params] as const
}

export function getApiQualityReportsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.quality.reports>[0],
  options?: Parameters<ReturnType<typeof client.api.quality.reports>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiQualityReportsIdQueryKey>
  >({
    queryKey: getApiQualityReportsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.quality
        .reports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiQualityReportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.quality.reports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiQualityReportsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.quality.reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiQualityReportsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiQualityReportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.quality.reports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiQualityReportsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.quality.reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiQualityReportsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiQualityReportsIdConfusionQueryKey(
  params: Parameters<typeof client.api.quality.reports>[0],
) {
  return ['api', '/api/quality/reports/{id}/confusion', params] as const
}

export function getApiQualityReportsIdConfusionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.quality.reports>[0],
  options?: Parameters<ReturnType<typeof client.api.quality.reports>['confusion']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiQualityReportsIdConfusionQueryKey>
  >({
    queryKey: getApiQualityReportsIdConfusionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.quality
        .reports(params)
        .confusion.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiQualityReportsIdConfusion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.quality.reports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiQualityReportsIdConfusionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.quality.reports>['confusion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiQualityReportsIdConfusionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiQualityReportsIdConfusion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.quality.reports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiQualityReportsIdConfusionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.quality.reports>['confusion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiQualityReportsIdConfusionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiQualityReportsIdConfusionMatrixQueryKey(
  params: Parameters<typeof client.api.quality.reports>[0],
  options: Parameters<
    ReturnType<typeof client.api.quality.reports>['confusion']['matrix']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/quality/reports/{id}/confusion/matrix', params, keyArgs] as const
}

export function getApiQualityReportsIdConfusionMatrixQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['matrix']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['matrix']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.quality.reports>[0],
  options: Parameters<
    ReturnType<typeof client.api.quality.reports>['confusion']['matrix']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['matrix']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiQualityReportsIdConfusionMatrixQueryKey>
  >({
    queryKey: getApiQualityReportsIdConfusionMatrixQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.quality
        .reports(params)
        .confusion.matrix.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiQualityReportsIdConfusionMatrix<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['matrix']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['matrix']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.quality.reports>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['matrix']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiQualityReportsIdConfusionMatrixQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.quality.reports>['confusion']['matrix']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiQualityReportsIdConfusionMatrixQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiQualityReportsIdConfusionMatrix<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['matrix']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['matrix']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.quality.reports>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.quality.reports>['confusion']['matrix']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiQualityReportsIdConfusionMatrixQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.quality.reports>['confusion']['matrix']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiQualityReportsIdConfusionMatrixQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiQualityReportsIdDataQueryKey(
  params: Parameters<typeof client.api.quality.reports>[0],
  options?: Parameters<ReturnType<typeof client.api.quality.reports>['data']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/quality/reports/{id}/data', params, keyArgs] as const
}

export function getApiQualityReportsIdDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.quality.reports>[0],
  options?: Parameters<ReturnType<typeof client.api.quality.reports>['data']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['data']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiQualityReportsIdDataQueryKey>
  >({
    queryKey: getApiQualityReportsIdDataQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.quality
        .reports(params)
        .data.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiQualityReportsIdData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.quality.reports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiQualityReportsIdDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.quality.reports>['data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiQualityReportsIdDataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiQualityReportsIdData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.quality.reports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.quality.reports>['data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiQualityReportsIdDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.quality.reports>['data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiQualityReportsIdDataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiQualitySettingsQueryKey(
  options?: Parameters<typeof client.api.quality.settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/quality/settings', keyArgs] as const
}

export function getApiQualitySettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.quality.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.quality.settings.get>>['error'], null>,
>(options?: Parameters<typeof client.api.quality.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.quality.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiQualitySettingsQueryKey>
  >({
    queryKey: getApiQualitySettingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.quality.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiQualitySettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.quality.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.quality.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.quality.settings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiQualitySettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.quality.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiQualitySettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiQualitySettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.quality.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.quality.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.quality.settings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiQualitySettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.quality.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiQualitySettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiQualitySettingsIdQueryKey(
  params: Parameters<typeof client.api.quality.settings>[0],
) {
  return ['api', '/api/quality/settings/{id}', params] as const
}

export function getApiQualitySettingsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.quality.settings>[0],
  options?: Parameters<ReturnType<typeof client.api.quality.settings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiQualitySettingsIdQueryKey>
  >({
    queryKey: getApiQualitySettingsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.quality
        .settings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiQualitySettingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.quality.settings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiQualitySettingsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.quality.settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiQualitySettingsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiQualitySettingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.quality.settings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiQualitySettingsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.quality.settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiQualitySettingsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiQualitySettingsIdMutationKey() {
  return ['api', '/api/quality/settings/{id}', 'PUT'] as const
}

export function getPutApiQualitySettingsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.quality.settings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.quality.settings>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.quality.settings>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiQualitySettingsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.quality.settings(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiQualitySettingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.quality.settings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.quality.settings>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.quality.settings>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiQualitySettingsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiQualitySettingsIdMutationKey() {
  return ['api', '/api/quality/settings/{id}', 'PATCH'] as const
}

export function getPatchApiQualitySettingsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.quality.settings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.quality.settings>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.quality.settings>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiQualitySettingsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.quality.settings(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiQualitySettingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.quality.settings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.quality.settings>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.quality.settings>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.quality.settings>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiQualitySettingsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiQualitySettingsRequirementsQueryKey(
  options?: Parameters<typeof client.api.quality.settings.requirements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/quality/settings/requirements', keyArgs] as const
}

export function getApiQualitySettingsRequirementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.quality.settings.requirements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.quality.settings.requirements.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.quality.settings.requirements.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.quality.settings.requirements.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiQualitySettingsRequirementsQueryKey>
  >({
    queryKey: getApiQualitySettingsRequirementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.quality.settings.requirements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiQualitySettingsRequirements<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.quality.settings.requirements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.quality.settings.requirements.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.quality.settings.requirements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiQualitySettingsRequirementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.quality.settings.requirements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiQualitySettingsRequirementsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiQualitySettingsRequirements<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.quality.settings.requirements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.quality.settings.requirements.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.quality.settings.requirements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiQualitySettingsRequirementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.quality.settings.requirements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiQualitySettingsRequirementsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiQualitySettingsRequirementsMutationKey() {
  return ['api', '/api/quality/settings/requirements', 'POST'] as const
}

export function getPostApiQualitySettingsRequirementsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.quality.settings.requirements.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.quality.settings.requirements.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.quality.settings.requirements.post>[0]
      options?: Parameters<typeof client.api.quality.settings.requirements.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiQualitySettingsRequirementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.quality.settings.requirements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiQualitySettingsRequirements<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.quality.settings.requirements.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.quality.settings.requirements.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.quality.settings.requirements.post>[0]
          options?: Parameters<typeof client.api.quality.settings.requirements.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiQualitySettingsRequirementsMutationOptions<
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

export function getApiQualitySettingsRequirementsIdQueryKey(
  params: Parameters<typeof client.api.quality.settings.requirements>[0],
) {
  return ['api', '/api/quality/settings/requirements/{id}', params] as const
}

export function getApiQualitySettingsRequirementsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.quality.settings.requirements>[0],
  options?: Parameters<ReturnType<typeof client.api.quality.settings.requirements>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiQualitySettingsRequirementsIdQueryKey>
  >({
    queryKey: getApiQualitySettingsRequirementsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.quality.settings
        .requirements(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiQualitySettingsRequirementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.quality.settings.requirements>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiQualitySettingsRequirementsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.quality.settings.requirements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiQualitySettingsRequirementsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiQualitySettingsRequirementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.quality.settings.requirements>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiQualitySettingsRequirementsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.quality.settings.requirements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiQualitySettingsRequirementsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiQualitySettingsRequirementsIdMutationKey() {
  return ['api', '/api/quality/settings/requirements/{id}', 'PUT'] as const
}

export function getPutApiQualitySettingsRequirementsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.quality.settings.requirements>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.quality.settings.requirements>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.quality.settings.requirements>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiQualitySettingsRequirementsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.quality.settings
        .requirements(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiQualitySettingsRequirementsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.quality.settings.requirements>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.quality.settings.requirements>['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.quality.settings.requirements>['put']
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
  const mutationDefaults = getPutApiQualitySettingsRequirementsIdMutationOptions<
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

export function getDeleteApiQualitySettingsRequirementsIdMutationKey() {
  return ['api', '/api/quality/settings/requirements/{id}', 'DELETE'] as const
}

export function getDeleteApiQualitySettingsRequirementsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.quality.settings.requirements>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.quality.settings.requirements>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.quality.settings.requirements>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiQualitySettingsRequirementsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.quality.settings
        .requirements(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiQualitySettingsRequirementsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.quality.settings.requirements>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.quality.settings.requirements>['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.quality.settings.requirements>['delete']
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
  const mutationDefaults = getDeleteApiQualitySettingsRequirementsIdMutationOptions<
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

export function getPatchApiQualitySettingsRequirementsIdMutationKey() {
  return ['api', '/api/quality/settings/requirements/{id}', 'PATCH'] as const
}

export function getPatchApiQualitySettingsRequirementsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.quality.settings.requirements>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.quality.settings.requirements>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.quality.settings.requirements>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiQualitySettingsRequirementsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.quality.settings
        .requirements(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiQualitySettingsRequirementsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.quality.settings.requirements>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.quality.settings.requirements>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.quality.settings.requirements>['patch']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.quality.settings.requirements>['patch']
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
  const mutationDefaults = getPatchApiQualitySettingsRequirementsIdMutationOptions<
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

export function getPostApiQualitySettingsRequirementsBulkMutationKey() {
  return ['api', '/api/quality/settings/requirements/bulk', 'POST'] as const
}

export function getPostApiQualitySettingsRequirementsBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.quality.settings.requirements.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.quality.settings.requirements.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.quality.settings.requirements.bulk.post>[0]
      options?: Parameters<typeof client.api.quality.settings.requirements.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiQualitySettingsRequirementsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.quality.settings.requirements.bulk.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiQualitySettingsRequirementsBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.quality.settings.requirements.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.quality.settings.requirements.bulk.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.quality.settings.requirements.bulk.post>[0]
          options?: Parameters<typeof client.api.quality.settings.requirements.bulk.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiQualitySettingsRequirementsBulkMutationOptions<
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

export function getApiRequestsQueryKey(options?: Parameters<typeof client.api.requests.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/requests', keyArgs] as const
}

export function getApiRequestsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.requests.get>>['error'], null>,
>(options?: Parameters<typeof client.api.requests.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.requests.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiRequestsQueryKey>
  >({
    queryKey: getApiRequestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiRequests<
  TData = Extract<Awaited<ReturnType<typeof client.api.requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.requests.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiRequests<
  TData = Extract<Awaited<ReturnType<typeof client.api.requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.requests.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiRequestsIdQueryKey(params: Parameters<typeof client.api.requests>[0]) {
  return ['api', '/api/requests/{id}', params] as const
}

export function getApiRequestsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.requests>[0],
  options?: Parameters<ReturnType<typeof client.api.requests>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.requests>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiRequestsIdQueryKey>
  >({
    queryKey: getApiRequestsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .requests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.requests>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.requests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRequestsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiRequestsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.requests>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.requests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiRequestsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiRequestsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiRequestsIdCancelMutationKey() {
  return ['api', '/api/requests/{id}/cancel', 'POST'] as const
}

export function getPostApiRequestsIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.requests>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.requests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.requests>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.requests>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.requests>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiRequestsIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.requests(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiRequestsIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.requests>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.requests>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.requests>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.requests>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.requests>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiRequestsIdCancelMutationOptions<TError, TOnMutateResult>(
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

export function getApiSchemaIndexQueryKey(options?: Parameters<typeof client.api.schema.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/schema/', keyArgs] as const
}

export function getApiSchemaIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.schema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.schema.get>>['error'], null>,
>(options?: Parameters<typeof client.api.schema.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.schema.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSchemaIndexQueryKey>
  >({
    queryKey: getApiSchemaIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSchemaIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.schema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.schema.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSchemaIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSchemaIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSchemaIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.schema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.schema.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSchemaIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSchemaIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiServerAboutQueryKey() {
  return ['api', '/api/server/about'] as const
}

export function getApiServerAboutQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.server.about.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.server.about.get>>['error'], null>,
>(options?: Parameters<typeof client.api.server.about.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.server.about.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiServerAboutQueryKey>
  >({
    queryKey: getApiServerAboutQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.server.about.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiServerAbout<
  TData = Extract<Awaited<ReturnType<typeof client.api.server.about.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.server.about.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.server.about.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiServerAboutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.server.about.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiServerAboutQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiServerAbout<
  TData = Extract<Awaited<ReturnType<typeof client.api.server.about.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.server.about.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.server.about.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiServerAboutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.server.about.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiServerAboutQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiServerAnnotationFormatsQueryKey() {
  return ['api', '/api/server/annotation/formats'] as const
}

export function getApiServerAnnotationFormatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.server.annotation.formats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.server.annotation.formats.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.server.annotation.formats.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.server.annotation.formats.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiServerAnnotationFormatsQueryKey>
  >({
    queryKey: getApiServerAnnotationFormatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.server.annotation.formats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiServerAnnotationFormats<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.server.annotation.formats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.server.annotation.formats.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.server.annotation.formats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiServerAnnotationFormatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.server.annotation.formats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiServerAnnotationFormatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiServerAnnotationFormats<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.server.annotation.formats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.server.annotation.formats.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.server.annotation.formats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiServerAnnotationFormatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.server.annotation.formats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiServerAnnotationFormatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiServerPluginsQueryKey() {
  return ['api', '/api/server/plugins'] as const
}

export function getApiServerPluginsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.server.plugins.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.server.plugins.get>>['error'], null>,
>(options?: Parameters<typeof client.api.server.plugins.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.server.plugins.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiServerPluginsQueryKey>
  >({
    queryKey: getApiServerPluginsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.server.plugins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiServerPlugins<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.server.plugins.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.server.plugins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.server.plugins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiServerPluginsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.server.plugins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiServerPluginsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiServerPlugins<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.server.plugins.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.server.plugins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.server.plugins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiServerPluginsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.server.plugins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiServerPluginsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiServerShareQueryKey(
  options?: Parameters<typeof client.api.server.share.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/server/share', keyArgs] as const
}

export function getApiServerShareQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.server.share.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.server.share.get>>['error'], null>,
>(options?: Parameters<typeof client.api.server.share.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.server.share.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiServerShareQueryKey>
  >({
    queryKey: getApiServerShareQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.server.share.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiServerShare<
  TData = Extract<Awaited<ReturnType<typeof client.api.server.share.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.server.share.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.server.share.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiServerShareQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.server.share.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiServerShareQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiServerShare<
  TData = Extract<Awaited<ReturnType<typeof client.api.server.share.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.server.share.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.server.share.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiServerShareQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.server.share.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiServerShareQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiTasksQueryKey(options?: Parameters<typeof client.api.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tasks', keyArgs] as const
}

export function getApiTasksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tasks.get>>['error'], null>,
>(options?: Parameters<typeof client.api.tasks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTasksQueryKey>
  >({
    queryKey: getApiTasksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.tasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTasks<
  TData = Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTasks<
  TData = Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiTasksMutationKey() {
  return ['api', '/api/tasks', 'POST'] as const
}

export function getPostApiTasksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.tasks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.tasks.post>[0]
      options?: Parameters<typeof client.api.tasks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.tasks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.tasks.post>[0]
          options?: Parameters<typeof client.api.tasks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTasksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTasksIdQueryKey(params: Parameters<typeof client.api.tasks>[0]) {
  return ['api', '/api/tasks/{id}', params] as const
}

export function getApiTasksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: Parameters<ReturnType<typeof client.api.tasks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTasksIdQueryKey>
  >({
    queryKey: getApiTasksIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .tasks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiTasksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTasksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTasksIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTasksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTasksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTasksIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiTasksIdMutationKey() {
  return ['api', '/api/tasks/{id}', 'DELETE'] as const
}

export function getDeleteApiTasksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.tasks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.tasks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTasksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTasksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tasks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.tasks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.tasks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiTasksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiTasksIdMutationKey() {
  return ['api', '/api/tasks/{id}', 'PATCH'] as const
}

export function getPatchApiTasksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.tasks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.tasks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiTasksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiTasksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tasks>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.tasks>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.tasks>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiTasksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTasksIdAnnotationsIndexQueryKey(
  params: Parameters<typeof client.api.tasks>[0],
) {
  return ['api', '/api/tasks/{id}/annotations/', params] as const
}

export function getApiTasksIdAnnotationsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: Parameters<ReturnType<typeof client.api.tasks>['annotations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTasksIdAnnotationsIndexQueryKey>
  >({
    queryKey: getApiTasksIdAnnotationsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .tasks(params)
        .annotations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiTasksIdAnnotationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTasksIdAnnotationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['annotations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiTasksIdAnnotationsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiTasksIdAnnotationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTasksIdAnnotationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['annotations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiTasksIdAnnotationsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiTasksIdAnnotationsIndexMutationKey() {
  return ['api', '/api/tasks/{id}/annotations/', 'PUT'] as const
}

export function getPutApiTasksIdAnnotationsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.tasks>['annotations']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.tasks>['annotations']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTasksIdAnnotationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks(params).annotations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTasksIdAnnotationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.tasks>['annotations']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.tasks>['annotations']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiTasksIdAnnotationsIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiTasksIdAnnotationsIndexMutationKey() {
  return ['api', '/api/tasks/{id}/annotations/', 'POST'] as const
}

export function getPostApiTasksIdAnnotationsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.tasks>['annotations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.tasks>['annotations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTasksIdAnnotationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks(params).annotations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTasksIdAnnotationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.tasks>['annotations']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.tasks>['annotations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTasksIdAnnotationsIndexMutationOptions<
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

export function getDeleteApiTasksIdAnnotationsIndexMutationKey() {
  return ['api', '/api/tasks/{id}/annotations/', 'DELETE'] as const
}

export function getDeleteApiTasksIdAnnotationsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.tasks>['annotations']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.tasks>['annotations']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTasksIdAnnotationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks(params).annotations.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTasksIdAnnotationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.tasks>['annotations']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.tasks>['annotations']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiTasksIdAnnotationsIndexMutationOptions<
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

export function getPatchApiTasksIdAnnotationsIndexMutationKey() {
  return ['api', '/api/tasks/{id}/annotations/', 'PATCH'] as const
}

export function getPatchApiTasksIdAnnotationsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.tasks>['annotations']['patch']>[0]
      options: Parameters<ReturnType<typeof client.api.tasks>['annotations']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiTasksIdAnnotationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks(params).annotations.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiTasksIdAnnotationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tasks>['annotations']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.tasks>['annotations']['patch']>[0]
          options: Parameters<ReturnType<typeof client.api.tasks>['annotations']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiTasksIdAnnotationsIndexMutationOptions<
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

export function getPostApiTasksIdBackupExportMutationKey() {
  return ['api', '/api/tasks/{id}/backup/export', 'POST'] as const
}

export function getPostApiTasksIdBackupExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['backup']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['backup']['export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.tasks>['backup']['export']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.tasks>['backup']['export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTasksIdBackupExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks(params).backup.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTasksIdBackupExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['backup']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tasks>['backup']['export']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.tasks>['backup']['export']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.tasks>['backup']['export']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTasksIdBackupExportMutationOptions<TError, TOnMutateResult>(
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

export function getApiTasksIdDataIndexQueryKey(
  params: Parameters<typeof client.api.tasks>[0],
  options: Parameters<ReturnType<typeof client.api.tasks>['data']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tasks/{id}/data/', params, keyArgs] as const
}

export function getApiTasksIdDataIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options: Parameters<ReturnType<typeof client.api.tasks>['data']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTasksIdDataIndexQueryKey>
  >({
    queryKey: getApiTasksIdDataIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .tasks(params)
        .data.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiTasksIdDataIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTasksIdDataIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.tasks>['data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiTasksIdDataIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiTasksIdDataIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTasksIdDataIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.tasks>['data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiTasksIdDataIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiTasksIdDataIndexMutationKey() {
  return ['api', '/api/tasks/{id}/data/', 'POST'] as const
}

export function getPostApiTasksIdDataIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.tasks>['data']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.tasks>['data']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTasksIdDataIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks(params).data.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTasksIdDataIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.tasks>['data']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.tasks>['data']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTasksIdDataIndexMutationOptions<TError, TOnMutateResult>(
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

export function getApiTasksIdDataMetaQueryKey(params: Parameters<typeof client.api.tasks>[0]) {
  return ['api', '/api/tasks/{id}/data/meta', params] as const
}

export function getApiTasksIdDataMetaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['meta']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: Parameters<ReturnType<typeof client.api.tasks>['data']['meta']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['meta']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTasksIdDataMetaQueryKey>
  >({
    queryKey: getApiTasksIdDataMetaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .tasks(params)
        .data.meta.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiTasksIdDataMeta<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['meta']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['meta']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTasksIdDataMetaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['data']['meta']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTasksIdDataMetaQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTasksIdDataMeta<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['meta']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['meta']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTasksIdDataMetaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['data']['meta']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTasksIdDataMetaQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchApiTasksIdDataMetaMutationKey() {
  return ['api', '/api/tasks/{id}/data/meta', 'PATCH'] as const
}

export function getPatchApiTasksIdDataMetaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['meta']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['meta']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.tasks>['data']['meta']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.tasks>['data']['meta']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiTasksIdDataMetaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks(params).data.meta.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiTasksIdDataMeta<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['meta']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tasks>['data']['meta']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.tasks>['data']['meta']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.tasks>['data']['meta']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiTasksIdDataMetaMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiTasksIdDatasetExportMutationKey() {
  return ['api', '/api/tasks/{id}/dataset/export', 'POST'] as const
}

export function getPostApiTasksIdDatasetExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['dataset']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['dataset']['export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.tasks>['dataset']['export']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.tasks>['dataset']['export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTasksIdDatasetExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks(params).dataset.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTasksIdDatasetExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['dataset']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tasks>['dataset']['export']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.tasks>['dataset']['export']['post']>[0]
          options: Parameters<ReturnType<typeof client.api.tasks>['dataset']['export']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTasksIdDatasetExportMutationOptions<TError, TOnMutateResult>(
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

export function getApiTasksIdPreviewQueryKey(params: Parameters<typeof client.api.tasks>[0]) {
  return ['api', '/api/tasks/{id}/preview', params] as const
}

export function getApiTasksIdPreviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['preview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: Parameters<ReturnType<typeof client.api.tasks>['preview']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['preview']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTasksIdPreviewQueryKey>
  >({
    queryKey: getApiTasksIdPreviewQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .tasks(params)
        .preview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiTasksIdPreview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['preview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tasks>['preview']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTasksIdPreviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['preview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTasksIdPreviewQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTasksIdPreview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['preview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tasks>['preview']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTasksIdPreviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['preview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTasksIdPreviewQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiTasksIdStatusQueryKey(params: Parameters<typeof client.api.tasks>[0]) {
  return ['api', '/api/tasks/{id}/status', params] as const
}

export function getApiTasksIdStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: Parameters<ReturnType<typeof client.api.tasks>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTasksIdStatusQueryKey>
  >({
    queryKey: getApiTasksIdStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .tasks(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiTasksIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tasks>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTasksIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTasksIdStatusQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTasksIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tasks>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTasksIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTasksIdStatusQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiTasksIdValidationLayoutQueryKey(
  params: Parameters<typeof client.api.tasks>[0],
) {
  return ['api', '/api/tasks/{id}/validation_layout', params] as const
}

export function getApiTasksIdValidationLayoutQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['validation_layout']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['validation_layout']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: Parameters<ReturnType<typeof client.api.tasks>['validation_layout']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['validation_layout']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTasksIdValidationLayoutQueryKey>
  >({
    queryKey: getApiTasksIdValidationLayoutQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .tasks(params)
        .validation_layout.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiTasksIdValidationLayout<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['validation_layout']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['validation_layout']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tasks>['validation_layout']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTasksIdValidationLayoutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['validation_layout']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiTasksIdValidationLayoutQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiTasksIdValidationLayout<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['validation_layout']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['validation_layout']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tasks>['validation_layout']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTasksIdValidationLayoutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['validation_layout']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiTasksIdValidationLayoutQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiTasksIdValidationLayoutMutationKey() {
  return ['api', '/api/tasks/{id}/validation_layout', 'PATCH'] as const
}

export function getPatchApiTasksIdValidationLayoutMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['validation_layout']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['validation_layout']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.tasks>['validation_layout']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.tasks>['validation_layout']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiTasksIdValidationLayoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks(params).validation_layout.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiTasksIdValidationLayout<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['validation_layout']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tasks>['validation_layout']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.tasks>['validation_layout']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.tasks>['validation_layout']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiTasksIdValidationLayoutMutationOptions<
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

export function getPostApiTasksBackupIndexMutationKey() {
  return ['api', '/api/tasks/backup/', 'POST'] as const
}

export function getPostApiTasksBackupIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tasks.backup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.tasks.backup.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.tasks.backup.post>[0]
      options?: Parameters<typeof client.api.tasks.backup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTasksBackupIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks.backup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTasksBackupIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tasks.backup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.tasks.backup.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.tasks.backup.post>[0]
          options?: Parameters<typeof client.api.tasks.backup.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTasksBackupIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUsersQueryKey(options?: Parameters<typeof client.api.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users', keyArgs] as const
}

export function getApiUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.get>>['error'], null>,
>(options?: Parameters<typeof client.api.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersQueryKey>
  >({
    queryKey: getApiUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsers<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUsers<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiUsersIdQueryKey(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users/{id}', params, keyArgs] as const
}

export function getApiUsersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersIdQueryKey>
  >({
    queryKey: getApiUsersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUsersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUsersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiUsersIdMutationKey() {
  return ['api', '/api/users/{id}', 'DELETE'] as const
}

export function getDeleteApiUsersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.users>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiUsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiUsersIdMutationKey() {
  return ['api', '/api/users/{id}', 'PATCH'] as const
}

export function getPatchApiUsersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiUsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.users>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.users>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiUsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUsersSelfQueryKey() {
  return ['api', '/api/users/self'] as const
}

export function getApiUsersSelfQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.self.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.self.get>>['error'], null>,
>(options?: Parameters<typeof client.api.users.self.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.users.self.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersSelfQueryKey>
  >({
    queryKey: getApiUsersSelfQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.users.self.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersSelf<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.self.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.self.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.users.self.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersSelfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.users.self.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUsersSelfQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUsersSelf<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.self.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.self.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.users.self.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersSelfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.users.self.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUsersSelfQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiWebhooksQueryKey(options?: Parameters<typeof client.api.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/webhooks', keyArgs] as const
}

export function getApiWebhooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.api.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiWebhooksQueryKey>
  >({
    queryKey: getApiWebhooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.api.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.api.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiWebhooksMutationKey() {
  return ['api', '/api/webhooks', 'POST'] as const
}

export function getPostApiWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.webhooks.post>[0]
      options?: Parameters<typeof client.api.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.webhooks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.webhooks.post>[0]
          options?: Parameters<typeof client.api.webhooks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiWebhooksIdQueryKey(params: Parameters<typeof client.api.webhooks>[0]) {
  return ['api', '/api/webhooks/{id}', params] as const
}

export function getApiWebhooksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.api.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiWebhooksIdQueryKey>
  >({
    queryKey: getApiWebhooksIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiWebhooksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiWebhooksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiWebhooksIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiWebhooksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiWebhooksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiWebhooksIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiWebhooksIdMutationKey() {
  return ['api', '/api/webhooks/{id}', 'PUT'] as const
}

export function getPutApiWebhooksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.webhooks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.webhooks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiWebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.webhooks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.webhooks>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.webhooks>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiWebhooksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiWebhooksIdMutationKey() {
  return ['api', '/api/webhooks/{id}', 'DELETE'] as const
}

export function getDeleteApiWebhooksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiWebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.webhooks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.webhooks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiWebhooksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiWebhooksIdMutationKey() {
  return ['api', '/api/webhooks/{id}', 'PATCH'] as const
}

export function getPatchApiWebhooksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.webhooks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.webhooks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiWebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.webhooks(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.webhooks>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.webhooks>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiWebhooksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiWebhooksIdDeliveriesQueryKey(
  params: Parameters<typeof client.api.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.api.webhooks>['deliveries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/webhooks/{id}/deliveries', params, keyArgs] as const
}

export function getApiWebhooksIdDeliveriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.api.webhooks>['deliveries']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiWebhooksIdDeliveriesQueryKey>
  >({
    queryKey: getApiWebhooksIdDeliveriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .webhooks(params)
        .deliveries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiWebhooksIdDeliveries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiWebhooksIdDeliveriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.webhooks>['deliveries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiWebhooksIdDeliveriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiWebhooksIdDeliveries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiWebhooksIdDeliveriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.webhooks>['deliveries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiWebhooksIdDeliveriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiWebhooksIdDeliveriesDeliveryIdQueryKey(
  params: Parameters<typeof client.api.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.api.webhooks>['deliveries']>[0],
) {
  return ['api', '/api/webhooks/{id}/deliveries/{delivery_id}', params, params2] as const
}

export function getApiWebhooksIdDeliveriesDeliveryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.api.webhooks>['deliveries']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiWebhooksIdDeliveriesDeliveryIdQueryKey>
  >({
    queryKey: getApiWebhooksIdDeliveriesDeliveryIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .webhooks(params)
        .deliveries(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiWebhooksIdDeliveriesDeliveryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.api.webhooks>['deliveries']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiWebhooksIdDeliveriesDeliveryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiWebhooksIdDeliveriesDeliveryIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiWebhooksIdDeliveriesDeliveryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.api.webhooks>['deliveries']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiWebhooksIdDeliveriesDeliveryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiWebhooksIdDeliveriesDeliveryIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiWebhooksIdDeliveriesDeliveryIdRedeliveryMutationKey() {
  return ['api', '/api/webhooks/{id}/deliveries/{delivery_id}/redelivery', 'POST'] as const
}

export function getPostApiWebhooksIdDeliveriesDeliveryIdRedeliveryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['redelivery']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.api.webhooks>['deliveries']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['redelivery']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['redelivery']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['redelivery']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiWebhooksIdDeliveriesDeliveryIdRedeliveryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .webhooks(params)
        .deliveries(params2)
        .redelivery.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiWebhooksIdDeliveriesDeliveryIdRedelivery<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['redelivery']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.api.webhooks>['deliveries']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['redelivery']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['redelivery']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.webhooks>['deliveries']>['redelivery']['post']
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
  const mutationDefaults = getPostApiWebhooksIdDeliveriesDeliveryIdRedeliveryMutationOptions<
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

export function getPostApiWebhooksIdPingMutationKey() {
  return ['api', '/api/webhooks/{id}/ping', 'POST'] as const
}

export function getPostApiWebhooksIdPingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['ping']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['ping']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.webhooks>['ping']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.webhooks>['ping']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiWebhooksIdPingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.webhooks(params).ping.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiWebhooksIdPing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['ping']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.webhooks>['ping']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.webhooks>['ping']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.webhooks>['ping']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiWebhooksIdPingMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiWebhooksEventsQueryKey(
  options?: Parameters<typeof client.api.webhooks.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/webhooks/events', keyArgs] as const
}

export function getApiWebhooksEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.webhooks.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhooks.events.get>>['error'], null>,
>(options?: Parameters<typeof client.api.webhooks.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.webhooks.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiWebhooksEventsQueryKey>
  >({
    queryKey: getApiWebhooksEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.webhooks.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiWebhooksEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.webhooks.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhooks.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.webhooks.events.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiWebhooksEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.webhooks.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiWebhooksEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiWebhooksEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.webhooks.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.webhooks.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.webhooks.events.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiWebhooksEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.webhooks.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiWebhooksEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
