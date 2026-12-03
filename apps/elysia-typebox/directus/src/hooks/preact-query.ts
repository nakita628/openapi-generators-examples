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

export function getActivityKey() {
  return ['activity'] as const
}

export function getAssetsKey() {
  return ['assets'] as const
}

export function getAuthKey() {
  return ['auth'] as const
}

export function getCollectionsKey() {
  return ['collections'] as const
}

export function getCommentsKey() {
  return ['comments'] as const
}

export function getExtensionsKey() {
  return ['extensions'] as const
}

export function getFieldsKey() {
  return ['fields'] as const
}

export function getFilesKey() {
  return ['files'] as const
}

export function getFlowsKey() {
  return ['flows'] as const
}

export function getFoldersKey() {
  return ['folders'] as const
}

export function getItemsKey() {
  return ['items'] as const
}

export function getOperationsKey() {
  return ['operations'] as const
}

export function getPermissionsKey() {
  return ['permissions'] as const
}

export function getPresetsKey() {
  return ['presets'] as const
}

export function getRelationsKey() {
  return ['relations'] as const
}

export function getRevisionsKey() {
  return ['revisions'] as const
}

export function getRolesKey() {
  return ['roles'] as const
}

export function getSchemaKey() {
  return ['schema'] as const
}

export function getServerKey() {
  return ['server'] as const
}

export function getSettingsKey() {
  return ['settings'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getUtilsKey() {
  return ['utils'] as const
}

export function getVersionsKey() {
  return ['versions'] as const
}

export function getActivityQueryKey(options?: Parameters<typeof client.activity.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['activity', '/activity', keyArgs] as const
}

export function getActivityQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.activity.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activity.get>>['error'], null>,
>(options?: Parameters<typeof client.activity.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.activity.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getActivityQueryKey>
  >({
    queryKey: getActivityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.activity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActivity<
  TData = Extract<Awaited<ReturnType<typeof client.activity.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.activity.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getActivityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.activity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getActivityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActivity<
  TData = Extract<Awaited<ReturnType<typeof client.activity.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.activity.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getActivityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.activity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getActivityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getActivityIdQueryKey(
  params: Parameters<typeof client.activity>[0],
  options?: Parameters<ReturnType<typeof client.activity>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['activity', '/activity/{id}', params, keyArgs] as const
}

export function getActivityIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.activity>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.activity>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.activity>[0],
  options?: Parameters<ReturnType<typeof client.activity>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.activity>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActivityIdQueryKey>
  >({
    queryKey: getActivityIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .activity(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useActivityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.activity>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.activity>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.activity>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.activity>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActivityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.activity>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getActivityIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActivityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.activity>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.activity>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.activity>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.activity>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActivityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.activity>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getActivityIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAssetsIdQueryKey(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets/{id}', params, keyArgs] as const
}

export function getAssetsIdQueryOptions<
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
    ReturnType<typeof getAssetsIdQueryKey>
  >({
    queryKey: getAssetsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAssetsId<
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
        ReturnType<typeof getAssetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAssetsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAssetsId<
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
        ReturnType<typeof getAssetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAssetsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAuthLoginMutationKey() {
  return ['auth', '/auth/login', 'POST'] as const
}

export function getPostAuthLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.login.post>[0]
      options?: Parameters<typeof client.auth.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.login.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.login.post>[0]
          options?: Parameters<typeof client.auth.login.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthRefreshMutationKey() {
  return ['auth', '/auth/refresh', 'POST'] as const
}

export function getPostAuthRefreshMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.refresh.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.refresh.post>[0]
      options?: Parameters<typeof client.auth.refresh.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.refresh.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.refresh.post>[0]
          options?: Parameters<typeof client.auth.refresh.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthRefreshMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthLogoutMutationKey() {
  return ['auth', '/auth/logout', 'POST'] as const
}

export function getPostAuthLogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.logout.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.logout.post>[0]
      options?: Parameters<typeof client.auth.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.logout.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.logout.post>[0]
          options?: Parameters<typeof client.auth.logout.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthLogoutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthPasswordRequestMutationKey() {
  return ['auth', '/auth/password/request', 'POST'] as const
}

export function getPostAuthPasswordRequestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.password.request.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.password.request.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.password.request.post>[0]
      options?: Parameters<typeof client.auth.password.request.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthPasswordRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.password.request.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthPasswordRequest<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.password.request.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.auth.password.request.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.auth.password.request.post>[0]
          options?: Parameters<typeof client.auth.password.request.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthPasswordRequestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthPasswordResetMutationKey() {
  return ['auth', '/auth/password/reset', 'POST'] as const
}

export function getPostAuthPasswordResetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.password.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.password.reset.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.password.reset.post>[0]
      options?: Parameters<typeof client.auth.password.reset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthPasswordResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.password.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthPasswordReset<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.password.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.auth.password.reset.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.auth.password.reset.post>[0]
          options?: Parameters<typeof client.auth.password.reset.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthPasswordResetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthOauthQueryKey() {
  return ['auth', '/auth/oauth'] as const
}

export function getAuthOauthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.auth.oauth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.oauth.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.oauth.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.auth.oauth.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthOauthQueryKey>
  >({
    queryKey: getAuthOauthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.oauth.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthOauth<
  TData = Extract<Awaited<ReturnType<typeof client.auth.oauth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.oauth.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.oauth.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthOauthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.oauth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthOauthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthOauth<
  TData = Extract<Awaited<ReturnType<typeof client.auth.oauth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.oauth.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.oauth.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthOauthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.oauth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthOauthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAuthOauthProviderQueryKey(
  params: Parameters<typeof client.auth.oauth>[0],
  options?: Parameters<ReturnType<typeof client.auth.oauth>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/oauth/{provider}', params, keyArgs] as const
}

export function getAuthOauthProviderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.oauth>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.auth.oauth>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.auth.oauth>[0],
  options?: Parameters<ReturnType<typeof client.auth.oauth>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.oauth>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthOauthProviderQueryKey>
  >({
    queryKey: getAuthOauthProviderQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth
        .oauth(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAuthOauthProvider<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.oauth>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.auth.oauth>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.auth.oauth>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.oauth>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthOauthProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.auth.oauth>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthOauthProviderQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthOauthProvider<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.oauth>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.auth.oauth>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.auth.oauth>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.oauth>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthOauthProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.auth.oauth>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthOauthProviderQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getItemsCollectionQueryKey(
  params: Parameters<typeof client.items>[0],
  options?: Parameters<ReturnType<typeof client.items>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['items', '/items/{collection}', params, keyArgs] as const
}

export function getItemsCollectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.items>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.items>[0],
  options?: Parameters<ReturnType<typeof client.items>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.items>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItemsCollectionQueryKey>
  >({
    queryKey: getItemsCollectionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .items(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useItemsCollection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.items>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.items>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.items>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItemsCollectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.items>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getItemsCollectionQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseItemsCollection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.items>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.items>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.items>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItemsCollectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.items>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getItemsCollectionQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostItemsCollectionMutationKey() {
  return ['items', '/items/{collection}', 'POST'] as const
}

export function getPostItemsCollectionMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.items>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.items>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.items>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.items>['post']>[0]
      options?: Parameters<ReturnType<typeof client.items>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemsCollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.items(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItemsCollection<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.items>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.items>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.items>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.items>['post']>[0]
          options?: Parameters<ReturnType<typeof client.items>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItemsCollectionMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteItemsCollectionMutationKey() {
  return ['items', '/items/{collection}', 'DELETE'] as const
}

export function getDeleteItemsCollectionMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.items>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.items>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.items>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.items>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.items>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteItemsCollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.items(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteItemsCollection<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.items>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.items>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.items>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.items>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.items>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteItemsCollectionMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchItemsCollectionMutationKey() {
  return ['items', '/items/{collection}', 'PATCH'] as const
}

export function getPatchItemsCollectionMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.items>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.items>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.items>['patch']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.items>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.items>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchItemsCollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.items(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchItemsCollection<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.items>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.items>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.items>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.items>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.items>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchItemsCollectionMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getItemsCollectionIdQueryKey(
  params: Parameters<typeof client.items>[0],
  params2: Parameters<ReturnType<typeof client.items>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.items>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['items', '/items/{collection}/{id}', params, params2, keyArgs] as const
}

export function getItemsCollectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.items>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.items>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.items>[0],
  params2: Parameters<ReturnType<typeof client.items>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.items>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.items>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getItemsCollectionIdQueryKey>
  >({
    queryKey: getItemsCollectionIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .items(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useItemsCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.items>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.items>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.items>[0],
  params2: Parameters<ReturnType<typeof client.items>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.items>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItemsCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.items>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getItemsCollectionIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseItemsCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.items>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.items>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.items>[0],
  params2: Parameters<ReturnType<typeof client.items>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.items>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItemsCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.items>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getItemsCollectionIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteItemsCollectionIdMutationKey() {
  return ['items', '/items/{collection}/{id}', 'DELETE'] as const
}

export function getDeleteItemsCollectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.items>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.items>[0],
  params2: Parameters<ReturnType<typeof client.items>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.items>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.items>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.items>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteItemsCollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.items(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteItemsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.items>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.items>[0],
  params2: Parameters<ReturnType<typeof client.items>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.items>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.items>>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.items>>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteItemsCollectionIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPatchItemsCollectionIdMutationKey() {
  return ['items', '/items/{collection}/{id}', 'PATCH'] as const
}

export function getPatchItemsCollectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.items>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.items>[0],
  params2: Parameters<ReturnType<typeof client.items>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.items>>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.items>>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.items>>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchItemsCollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.items(params)(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchItemsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.items>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.items>[0],
  params2: Parameters<ReturnType<typeof client.items>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.items>>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.items>>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.items>>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchItemsCollectionIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPresetsQueryKey(options?: Parameters<typeof client.presets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['presets', '/presets', keyArgs] as const
}

export function getPresetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.presets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.presets.get>>['error'], null>,
>(options?: Parameters<typeof client.presets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.presets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPresetsQueryKey>
  >({
    queryKey: getPresetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.presets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePresets<
  TData = Extract<Awaited<ReturnType<typeof client.presets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.presets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.presets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPresetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.presets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPresetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePresets<
  TData = Extract<Awaited<ReturnType<typeof client.presets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.presets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.presets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPresetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.presets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPresetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPresetsMutationKey() {
  return ['presets', '/presets', 'POST'] as const
}

export function getPostPresetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.presets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.presets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.presets.post>[0]
      options?: Parameters<typeof client.presets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPresetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.presets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPresets<
  TError = Exclude<Awaited<ReturnType<typeof client.presets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.presets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.presets.post>[0]
          options?: Parameters<typeof client.presets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPresetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePresetsMutationKey() {
  return ['presets', '/presets', 'DELETE'] as const
}

export function getDeletePresetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.presets.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.presets.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.presets.delete>[0]
      options?: Parameters<typeof client.presets.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePresetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.presets.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePresets<
  TError = Exclude<Awaited<ReturnType<typeof client.presets.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.presets.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.presets.delete>[0]
          options?: Parameters<typeof client.presets.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePresetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPresetsMutationKey() {
  return ['presets', '/presets', 'PATCH'] as const
}

export function getPatchPresetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.presets.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.presets.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.presets.patch>[0]
      options?: Parameters<typeof client.presets.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPresetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.presets.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPresets<
  TError = Exclude<Awaited<ReturnType<typeof client.presets.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.presets.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.presets.patch>[0]
          options?: Parameters<typeof client.presets.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPresetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPresetsIdQueryKey(
  params: Parameters<typeof client.presets>[0],
  options?: Parameters<ReturnType<typeof client.presets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['presets', '/presets/{id}', params, keyArgs] as const
}

export function getPresetsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.presets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.presets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.presets>[0],
  options?: Parameters<ReturnType<typeof client.presets>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.presets>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPresetsIdQueryKey>
  >({
    queryKey: getPresetsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .presets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePresetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.presets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.presets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.presets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.presets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPresetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.presets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPresetsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePresetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.presets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.presets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.presets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.presets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPresetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.presets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPresetsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeletePresetsIdMutationKey() {
  return ['presets', '/presets/{id}', 'DELETE'] as const
}

export function getDeletePresetsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.presets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.presets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.presets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.presets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.presets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePresetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.presets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePresetsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.presets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.presets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.presets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.presets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.presets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePresetsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPresetsIdMutationKey() {
  return ['presets', '/presets/{id}', 'PATCH'] as const
}

export function getPatchPresetsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.presets>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.presets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.presets>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.presets>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.presets>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPresetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.presets(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPresetsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.presets>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.presets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.presets>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.presets>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.presets>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPresetsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCollectionsQueryKey() {
  return ['collections', '/collections'] as const
}

export function getCollectionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(options?: Parameters<typeof client.collections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsQueryKey>
  >({
    queryKey: getCollectionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCollections<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCollections<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCollectionsMutationKey() {
  return ['collections', '/collections', 'POST'] as const
}

export function getPostCollectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.collections.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.collections.post>[0]
      options?: Parameters<typeof client.collections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.collections.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.collections.post>[0]
          options?: Parameters<typeof client.collections.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCollectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCollectionsIdQueryKey(params: Parameters<typeof client.collections>[0]) {
  return ['collections', '/collections/{id}', params] as const
}

export function getCollectionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsIdQueryKey>
  >({
    queryKey: getCollectionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCollectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCollectionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCollectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCollectionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteCollectionsIdMutationKey() {
  return ['collections', '/collections/{id}', 'DELETE'] as const
}

export function getDeleteCollectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.collections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCollectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCollectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.collections>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.collections>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCollectionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCollectionsIdMutationKey() {
  return ['collections', '/collections/{id}', 'PATCH'] as const
}

export function getPatchCollectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCollectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCollectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.collections>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.collections>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCollectionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCommentsQueryKey(options?: Parameters<typeof client.comments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['comments', '/comments', keyArgs] as const
}

export function getCommentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.comments.get>>['error'], null>,
>(options?: Parameters<typeof client.comments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.comments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCommentsQueryKey>
  >({
    queryKey: getCommentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.comments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useComments<
  TData = Extract<Awaited<ReturnType<typeof client.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.comments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.comments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.comments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCommentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseComments<
  TData = Extract<Awaited<ReturnType<typeof client.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.comments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.comments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.comments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCommentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCommentsMutationKey() {
  return ['comments', '/comments', 'POST'] as const
}

export function getPostCommentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.comments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.comments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.comments.post>[0]
      options?: Parameters<typeof client.comments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostComments<
  TError = Exclude<Awaited<ReturnType<typeof client.comments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.comments.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.comments.post>[0]
          options?: Parameters<typeof client.comments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCommentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCommentsMutationKey() {
  return ['comments', '/comments', 'DELETE'] as const
}

export function getDeleteCommentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.comments.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.comments.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.comments.delete>[0]
      options?: Parameters<typeof client.comments.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.comments.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteComments<
  TError = Exclude<Awaited<ReturnType<typeof client.comments.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.comments.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.comments.delete>[0]
          options?: Parameters<typeof client.comments.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCommentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCommentsMutationKey() {
  return ['comments', '/comments', 'PATCH'] as const
}

export function getPatchCommentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.comments.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.comments.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.comments.patch>[0]
      options?: Parameters<typeof client.comments.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.comments.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchComments<
  TError = Exclude<Awaited<ReturnType<typeof client.comments.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.comments.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.comments.patch>[0]
          options?: Parameters<typeof client.comments.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCommentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCommentsIdQueryKey(
  params: Parameters<typeof client.comments>[0],
  options?: Parameters<ReturnType<typeof client.comments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['comments', '/comments/{id}', params, keyArgs] as const
}

export function getCommentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.comments>[0],
  options?: Parameters<ReturnType<typeof client.comments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommentsIdQueryKey>
  >({
    queryKey: getCommentsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .comments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCommentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCommentsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCommentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCommentsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteCommentsIdMutationKey() {
  return ['comments', '/comments/{id}', 'DELETE'] as const
}

export function getDeleteCommentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.comments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.comments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.comments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCommentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.comments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCommentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.comments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.comments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.comments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCommentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCommentsIdMutationKey() {
  return ['comments', '/comments/{id}', 'PATCH'] as const
}

export function getPatchCommentsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.comments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.comments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.comments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCommentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.comments(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCommentsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.comments>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.comments>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.comments>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCommentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getExtensionsQueryKey() {
  return ['extensions', '/extensions'] as const
}

export function getExtensionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.extensions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.get>>['error'], null>,
>(options?: Parameters<typeof client.extensions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.extensions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExtensionsQueryKey>
  >({
    queryKey: getExtensionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.extensions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExtensions<
  TData = Extract<Awaited<ReturnType<typeof client.extensions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.extensions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExtensionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.extensions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExtensionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExtensions<
  TData = Extract<Awaited<ReturnType<typeof client.extensions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.extensions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExtensionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.extensions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExtensionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchExtensionsNameMutationKey() {
  return ['extensions', '/extensions/{name}', 'PATCH'] as const
}

export function getPatchExtensionsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extensions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.extensions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.extensions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.extensions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.extensions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchExtensionsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extensions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchExtensionsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extensions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.extensions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.extensions>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.extensions>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.extensions>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchExtensionsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchExtensionsBundleNameMutationKey() {
  return ['extensions', '/extensions/{bundle}/{name}', 'PATCH'] as const
}

export function getPatchExtensionsBundleNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.extensions>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.extensions>[0],
  params2: Parameters<ReturnType<typeof client.extensions>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.extensions>>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.extensions>>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.extensions>>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchExtensionsBundleNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extensions(params)(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchExtensionsBundleName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.extensions>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.extensions>[0],
  params2: Parameters<ReturnType<typeof client.extensions>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.extensions>>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.extensions>>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.extensions>>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchExtensionsBundleNameMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getFieldsQueryKey() {
  return ['fields', '/fields'] as const
}

export function getFieldsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.fields.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fields.get>>['error'], null>,
>(options?: Parameters<typeof client.fields.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.fields.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFieldsQueryKey>
  >({
    queryKey: getFieldsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.fields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFields<
  TData = Extract<Awaited<ReturnType<typeof client.fields.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fields.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.fields.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFieldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFields<
  TData = Extract<Awaited<ReturnType<typeof client.fields.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fields.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.fields.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFieldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFieldsCollectionQueryKey(params: Parameters<typeof client.fields>[0]) {
  return ['fields', '/fields/{collection}', params] as const
}

export function getFieldsCollectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fields>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.fields>[0],
  options?: Parameters<ReturnType<typeof client.fields>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.fields>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFieldsCollectionQueryKey>
  >({
    queryKey: getFieldsCollectionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .fields(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFieldsCollection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fields>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.fields>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.fields>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFieldsCollectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fields>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFieldsCollectionQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFieldsCollection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fields>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.fields>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.fields>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFieldsCollectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fields>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFieldsCollectionQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFieldsCollectionMutationKey() {
  return ['fields', '/fields/{collection}', 'POST'] as const
}

export function getPostFieldsCollectionMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fields>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.fields>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.fields>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.fields>['post']>[0]
      options?: Parameters<ReturnType<typeof client.fields>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFieldsCollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fields(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFieldsCollection<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fields>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.fields>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.fields>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.fields>['post']>[0]
          options?: Parameters<ReturnType<typeof client.fields>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFieldsCollectionMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFieldsCollectionIdQueryKey(
  params: Parameters<typeof client.fields>[0],
  params2: Parameters<ReturnType<typeof client.fields>>[0],
) {
  return ['fields', '/fields/{collection}/{id}', params, params2] as const
}

export function getFieldsCollectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.fields>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.fields>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fields>[0],
  params2: Parameters<ReturnType<typeof client.fields>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.fields>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.fields>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFieldsCollectionIdQueryKey>
  >({
    queryKey: getFieldsCollectionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .fields(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFieldsCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.fields>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.fields>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fields>[0],
  params2: Parameters<ReturnType<typeof client.fields>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.fields>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFieldsCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.fields>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFieldsCollectionIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFieldsCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.fields>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.fields>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fields>[0],
  params2: Parameters<ReturnType<typeof client.fields>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.fields>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFieldsCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.fields>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFieldsCollectionIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteFieldsCollectionIdMutationKey() {
  return ['fields', '/fields/{collection}/{id}', 'DELETE'] as const
}

export function getDeleteFieldsCollectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.fields>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.fields>[0],
  params2: Parameters<ReturnType<typeof client.fields>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.fields>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.fields>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.fields>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFieldsCollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fields(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFieldsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.fields>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.fields>[0],
  params2: Parameters<ReturnType<typeof client.fields>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.fields>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.fields>>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.fields>>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFieldsCollectionIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPatchFieldsCollectionIdMutationKey() {
  return ['fields', '/fields/{collection}/{id}', 'PATCH'] as const
}

export function getPatchFieldsCollectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.fields>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.fields>[0],
  params2: Parameters<ReturnType<typeof client.fields>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.fields>>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.fields>>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.fields>>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFieldsCollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fields(params)(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFieldsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.fields>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.fields>[0],
  params2: Parameters<ReturnType<typeof client.fields>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.fields>>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.fields>>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.fields>>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchFieldsCollectionIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getFilesQueryKey(options?: Parameters<typeof client.files.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files', keyArgs] as const
}

export function getFilesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.get>>['error'], null>,
>(options?: Parameters<typeof client.files.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFilesQueryKey>
  >({
    queryKey: getFilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.files.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFiles<
  TData = Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.files.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFiles<
  TData = Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.files.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFilesMutationKey() {
  return ['files', '/files', 'POST'] as const
}

export function getPostFilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.files.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.files.post>[0]
      options?: Parameters<typeof client.files.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.files.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.files.post>[0]
          options?: Parameters<typeof client.files.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteFilesMutationKey() {
  return ['files', '/files', 'DELETE'] as const
}

export function getDeleteFilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.files.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.files.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.files.delete>[0]
      options?: Parameters<typeof client.files.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.files.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.files.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.files.delete>[0]
          options?: Parameters<typeof client.files.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchFilesMutationKey() {
  return ['files', '/files', 'PATCH'] as const
}

export function getPatchFilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.files.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.files.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.files.patch>[0]
      options?: Parameters<typeof client.files.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.files.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.files.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.files.patch>[0]
          options?: Parameters<typeof client.files.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchFilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFilesIdQueryKey(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{id}', params, keyArgs] as const
}

export function getFilesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFilesIdQueryKey>
  >({
    queryKey: getFilesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFilesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFilesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteFilesIdMutationKey() {
  return ['files', '/files/{id}', 'DELETE'] as const
}

export function getDeleteFilesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.files>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.files>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFilesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.files>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.files>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFilesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchFilesIdMutationKey() {
  return ['files', '/files/{id}', 'PATCH'] as const
}

export function getPatchFilesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.files>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.files>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.files>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFilesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.files>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.files>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.files>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchFilesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFlowsQueryKey(options?: Parameters<typeof client.flows.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['flows', '/flows', keyArgs] as const
}

export function getFlowsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.flows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.flows.get>>['error'], null>,
>(options?: Parameters<typeof client.flows.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.flows.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFlowsQueryKey>
  >({
    queryKey: getFlowsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.flows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFlows<
  TData = Extract<Awaited<ReturnType<typeof client.flows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.flows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.flows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.flows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFlowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFlows<
  TData = Extract<Awaited<ReturnType<typeof client.flows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.flows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.flows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.flows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFlowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFlowsMutationKey() {
  return ['flows', '/flows', 'POST'] as const
}

export function getPostFlowsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.flows.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.flows.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.flows.post>[0]
      options?: Parameters<typeof client.flows.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFlowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.flows.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFlows<
  TError = Exclude<Awaited<ReturnType<typeof client.flows.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.flows.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.flows.post>[0]
          options?: Parameters<typeof client.flows.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFlowsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteFlowsMutationKey() {
  return ['flows', '/flows', 'DELETE'] as const
}

export function getDeleteFlowsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.flows.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.flows.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.flows.delete>[0]
      options?: Parameters<typeof client.flows.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFlowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.flows.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFlows<
  TError = Exclude<Awaited<ReturnType<typeof client.flows.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.flows.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.flows.delete>[0]
          options?: Parameters<typeof client.flows.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFlowsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchFlowsMutationKey() {
  return ['flows', '/flows', 'PATCH'] as const
}

export function getPatchFlowsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.flows.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.flows.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.flows.patch>[0]
      options?: Parameters<typeof client.flows.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFlowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.flows.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFlows<
  TError = Exclude<Awaited<ReturnType<typeof client.flows.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.flows.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.flows.patch>[0]
          options?: Parameters<typeof client.flows.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchFlowsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFlowsIdQueryKey(params: Parameters<typeof client.flows>[0]) {
  return ['flows', '/flows/{id}', params] as const
}

export function getFlowsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.flows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.flows>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.flows>[0],
  options?: Parameters<ReturnType<typeof client.flows>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.flows>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFlowsIdQueryKey>
  >({
    queryKey: getFlowsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .flows(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFlowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.flows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.flows>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.flows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.flows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFlowsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.flows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFlowsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFlowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.flows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.flows>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.flows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.flows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFlowsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.flows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFlowsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteFlowsIdMutationKey() {
  return ['flows', '/flows/{id}', 'DELETE'] as const
}

export function getDeleteFlowsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.flows>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.flows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.flows>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.flows>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.flows>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFlowsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.flows(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFlowsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.flows>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.flows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.flows>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.flows>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.flows>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFlowsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchFlowsIdMutationKey() {
  return ['flows', '/flows/{id}', 'PATCH'] as const
}

export function getPatchFlowsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.flows>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.flows>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.flows>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.flows>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.flows>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFlowsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.flows(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFlowsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.flows>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.flows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.flows>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.flows>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.flows>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchFlowsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFoldersQueryKey(options?: Parameters<typeof client.folders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['folders', '/folders', keyArgs] as const
}

export function getFoldersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.folders.get>>['error'], null>,
>(options?: Parameters<typeof client.folders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFoldersQueryKey>
  >({
    queryKey: getFoldersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.folders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFolders<
  TData = Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.folders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.folders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFolders<
  TData = Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.folders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.folders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFoldersMutationKey() {
  return ['folders', '/folders', 'POST'] as const
}

export function getPostFoldersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.folders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.folders.post>[0]
      options?: Parameters<typeof client.folders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.folders.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.folders.post>[0]
          options?: Parameters<typeof client.folders.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFoldersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteFoldersMutationKey() {
  return ['folders', '/folders', 'DELETE'] as const
}

export function getDeleteFoldersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.folders.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.folders.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.folders.delete>[0]
      options?: Parameters<typeof client.folders.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folders.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.folders.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.folders.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.folders.delete>[0]
          options?: Parameters<typeof client.folders.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFoldersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchFoldersMutationKey() {
  return ['folders', '/folders', 'PATCH'] as const
}

export function getPatchFoldersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.folders.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.folders.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.folders.patch>[0]
      options?: Parameters<typeof client.folders.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folders.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.folders.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.folders.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.folders.patch>[0]
          options?: Parameters<typeof client.folders.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchFoldersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFoldersIdQueryKey(
  params: Parameters<typeof client.folders>[0],
  options?: Parameters<ReturnType<typeof client.folders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['folders', '/folders/{id}', params, keyArgs] as const
}

export function getFoldersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.folders>[0],
  options?: Parameters<ReturnType<typeof client.folders>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFoldersIdQueryKey>
  >({
    queryKey: getFoldersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .folders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFoldersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFoldersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoldersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFoldersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteFoldersIdMutationKey() {
  return ['folders', '/folders/{id}', 'DELETE'] as const
}

export function getDeleteFoldersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.folders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.folders>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.folders>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFoldersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folders(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFoldersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.folders>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.folders>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFoldersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchFoldersIdMutationKey() {
  return ['folders', '/folders/{id}', 'PATCH'] as const
}

export function getPatchFoldersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.folders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.folders>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.folders>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.folders>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFoldersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folders(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFoldersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.folders>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.folders>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.folders>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchFoldersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOperationsQueryKey(options?: Parameters<typeof client.operations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['operations', '/operations', keyArgs] as const
}

export function getOperationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.operations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.operations.get>>['error'], null>,
>(options?: Parameters<typeof client.operations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.operations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOperationsQueryKey>
  >({
    queryKey: getOperationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.operations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOperations<
  TData = Extract<Awaited<ReturnType<typeof client.operations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.operations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.operations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.operations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOperationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOperations<
  TData = Extract<Awaited<ReturnType<typeof client.operations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.operations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.operations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.operations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOperationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOperationsMutationKey() {
  return ['operations', '/operations', 'POST'] as const
}

export function getPostOperationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.operations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.operations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.operations.post>[0]
      options?: Parameters<typeof client.operations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOperationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.operations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOperations<
  TError = Exclude<Awaited<ReturnType<typeof client.operations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.operations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.operations.post>[0]
          options?: Parameters<typeof client.operations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOperationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOperationsMutationKey() {
  return ['operations', '/operations', 'DELETE'] as const
}

export function getDeleteOperationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.operations.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.operations.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.operations.delete>[0]
      options?: Parameters<typeof client.operations.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOperationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.operations.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOperations<
  TError = Exclude<Awaited<ReturnType<typeof client.operations.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.operations.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.operations.delete>[0]
          options?: Parameters<typeof client.operations.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOperationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchOperationsMutationKey() {
  return ['operations', '/operations', 'PATCH'] as const
}

export function getPatchOperationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.operations.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.operations.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.operations.patch>[0]
      options?: Parameters<typeof client.operations.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOperationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.operations.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOperations<
  TError = Exclude<Awaited<ReturnType<typeof client.operations.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.operations.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.operations.patch>[0]
          options?: Parameters<typeof client.operations.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOperationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOperationsIdQueryKey(params: Parameters<typeof client.operations>[0]) {
  return ['operations', '/operations/{id}', params] as const
}

export function getOperationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.operations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.operations>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.operations>[0],
  options?: Parameters<ReturnType<typeof client.operations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.operations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOperationsIdQueryKey>
  >({
    queryKey: getOperationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .operations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOperationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.operations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.operations>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.operations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.operations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOperationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.operations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOperationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOperationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.operations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.operations>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.operations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.operations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOperationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.operations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOperationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteOperationsIdMutationKey() {
  return ['operations', '/operations/{id}', 'DELETE'] as const
}

export function getDeleteOperationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.operations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.operations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.operations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.operations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.operations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOperationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.operations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOperationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.operations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.operations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.operations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.operations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.operations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOperationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchOperationsIdMutationKey() {
  return ['operations', '/operations/{id}', 'PATCH'] as const
}

export function getPatchOperationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.operations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.operations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.operations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.operations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.operations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOperationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.operations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOperationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.operations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.operations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.operations>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.operations>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.operations>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOperationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPermissionsQueryKey(options?: Parameters<typeof client.permissions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['permissions', '/permissions', keyArgs] as const
}

export function getPermissionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.get>>['error'], null>,
>(options?: Parameters<typeof client.permissions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPermissionsQueryKey>
  >({
    queryKey: getPermissionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.permissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePermissions<
  TData = Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.permissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPermissionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePermissions<
  TData = Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.permissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPermissionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPermissionsMutationKey() {
  return ['permissions', '/permissions', 'POST'] as const
}

export function getPostPermissionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.permissions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.permissions.post>[0]
      options?: Parameters<typeof client.permissions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.permissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPermissions<
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.permissions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.permissions.post>[0]
          options?: Parameters<typeof client.permissions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPermissionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePermissionsMutationKey() {
  return ['permissions', '/permissions', 'DELETE'] as const
}

export function getDeletePermissionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.permissions.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.permissions.delete>[0]
      options?: Parameters<typeof client.permissions.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.permissions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePermissions<
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.permissions.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.permissions.delete>[0]
          options?: Parameters<typeof client.permissions.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePermissionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPermissionsMutationKey() {
  return ['permissions', '/permissions', 'PATCH'] as const
}

export function getPatchPermissionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.permissions.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.permissions.patch>[0]
      options?: Parameters<typeof client.permissions.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.permissions.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPermissions<
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.permissions.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.permissions.patch>[0]
          options?: Parameters<typeof client.permissions.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPermissionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPermissionsMeQueryKey() {
  return ['permissions', '/permissions/me'] as const
}

export function getPermissionsMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.permissions.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.me.get>>['error'], null>,
>(options?: Parameters<typeof client.permissions.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.permissions.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPermissionsMeQueryKey>
  >({
    queryKey: getPermissionsMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.permissions.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePermissionsMe<
  TData = Extract<Awaited<ReturnType<typeof client.permissions.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.permissions.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPermissionsMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.permissions.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPermissionsMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePermissionsMe<
  TData = Extract<Awaited<ReturnType<typeof client.permissions.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.permissions.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPermissionsMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.permissions.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPermissionsMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPermissionsIdQueryKey(
  params: Parameters<typeof client.permissions>[0],
  options?: Parameters<ReturnType<typeof client.permissions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['permissions', '/permissions/{id}', params, keyArgs] as const
}

export function getPermissionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.permissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.permissions>[0],
  options?: Parameters<ReturnType<typeof client.permissions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.permissions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPermissionsIdQueryKey>
  >({
    queryKey: getPermissionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .permissions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePermissionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.permissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.permissions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.permissions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPermissionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.permissions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPermissionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePermissionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.permissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.permissions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.permissions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPermissionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.permissions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPermissionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeletePermissionsIdMutationKey() {
  return ['permissions', '/permissions/{id}', 'DELETE'] as const
}

export function getDeletePermissionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.permissions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.permissions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.permissions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.permissions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.permissions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePermissionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.permissions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePermissionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.permissions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.permissions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.permissions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.permissions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.permissions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePermissionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPermissionsIdMutationKey() {
  return ['permissions', '/permissions/{id}', 'PATCH'] as const
}

export function getPatchPermissionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.permissions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.permissions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.permissions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.permissions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.permissions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPermissionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.permissions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPermissionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.permissions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.permissions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.permissions>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.permissions>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.permissions>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPermissionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRelationsQueryKey() {
  return ['relations', '/relations'] as const
}

export function getRelationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.relations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.relations.get>>['error'], null>,
>(options?: Parameters<typeof client.relations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.relations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRelationsQueryKey>
  >({
    queryKey: getRelationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.relations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRelations<
  TData = Extract<Awaited<ReturnType<typeof client.relations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.relations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.relations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRelationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.relations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRelationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRelations<
  TData = Extract<Awaited<ReturnType<typeof client.relations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.relations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.relations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRelationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.relations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRelationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRelationsMutationKey() {
  return ['relations', '/relations', 'POST'] as const
}

export function getPostRelationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.relations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.relations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.relations.post>[0]
      options?: Parameters<typeof client.relations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRelationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.relations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRelations<
  TError = Exclude<Awaited<ReturnType<typeof client.relations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.relations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.relations.post>[0]
          options?: Parameters<typeof client.relations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRelationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRelationsIdQueryKey(params: Parameters<typeof client.relations>[0]) {
  return ['relations', '/relations/{id}', params] as const
}

export function getRelationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.relations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.relations>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.relations>[0],
  options?: Parameters<ReturnType<typeof client.relations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.relations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRelationsIdQueryKey>
  >({
    queryKey: getRelationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .relations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRelationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.relations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.relations>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.relations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.relations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRelationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.relations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRelationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRelationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.relations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.relations>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.relations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.relations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRelationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.relations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRelationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteRelationsIdMutationKey() {
  return ['relations', '/relations/{id}', 'DELETE'] as const
}

export function getDeleteRelationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.relations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.relations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.relations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.relations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.relations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRelationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.relations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRelationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.relations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.relations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.relations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.relations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.relations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRelationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchRelationsIdMutationKey() {
  return ['relations', '/relations/{id}', 'PATCH'] as const
}

export function getPatchRelationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.relations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.relations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.relations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.relations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.relations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRelationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.relations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRelationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.relations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.relations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.relations>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.relations>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.relations>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRelationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRevisionsQueryKey(options?: Parameters<typeof client.revisions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['revisions', '/revisions', keyArgs] as const
}

export function getRevisionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.revisions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.revisions.get>>['error'], null>,
>(options?: Parameters<typeof client.revisions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.revisions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRevisionsQueryKey>
  >({
    queryKey: getRevisionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.revisions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRevisions<
  TData = Extract<Awaited<ReturnType<typeof client.revisions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.revisions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.revisions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.revisions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRevisionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRevisions<
  TData = Extract<Awaited<ReturnType<typeof client.revisions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.revisions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.revisions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.revisions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRevisionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRevisionsIdQueryKey(
  params: Parameters<typeof client.revisions>[0],
  options?: Parameters<ReturnType<typeof client.revisions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['revisions', '/revisions/{id}', params, keyArgs] as const
}

export function getRevisionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.revisions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.revisions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.revisions>[0],
  options?: Parameters<ReturnType<typeof client.revisions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.revisions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRevisionsIdQueryKey>
  >({
    queryKey: getRevisionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .revisions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRevisionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.revisions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.revisions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.revisions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.revisions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRevisionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.revisions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRevisionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRevisionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.revisions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.revisions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.revisions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.revisions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRevisionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.revisions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRevisionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRolesQueryKey(options?: Parameters<typeof client.roles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['roles', '/roles', keyArgs] as const
}

export function getRolesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(options?: Parameters<typeof client.roles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRolesQueryKey>
  >({
    queryKey: getRolesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRoles<
  TData = Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRoles<
  TData = Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRolesMutationKey() {
  return ['roles', '/roles', 'POST'] as const
}

export function getPostRolesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.roles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.roles.post>[0]
      options?: Parameters<typeof client.roles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.roles.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.roles.post>[0]
          options?: Parameters<typeof client.roles.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRolesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteRolesMutationKey() {
  return ['roles', '/roles', 'DELETE'] as const
}

export function getDeleteRolesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.roles.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.roles.delete>[0]
      options?: Parameters<typeof client.roles.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roles.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.roles.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.roles.delete>[0]
          options?: Parameters<typeof client.roles.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRolesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchRolesMutationKey() {
  return ['roles', '/roles', 'PATCH'] as const
}

export function getPatchRolesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.roles.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.roles.patch>[0]
      options?: Parameters<typeof client.roles.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roles.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.roles.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.roles.patch>[0]
          options?: Parameters<typeof client.roles.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRolesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRolesIdQueryKey(
  params: Parameters<typeof client.roles>[0],
  options?: Parameters<ReturnType<typeof client.roles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['roles', '/roles/{id}', params, keyArgs] as const
}

export function getRolesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.roles>[0],
  options?: Parameters<ReturnType<typeof client.roles>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRolesIdQueryKey>
  >({
    queryKey: getRolesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .roles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRolesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.roles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRolesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRolesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRolesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.roles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRolesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRolesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteRolesIdMutationKey() {
  return ['roles', '/roles/{id}', 'DELETE'] as const
}

export function getDeleteRolesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.roles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.roles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRolesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roles(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRolesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.roles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.roles>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.roles>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRolesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchRolesIdMutationKey() {
  return ['roles', '/roles/{id}', 'PATCH'] as const
}

export function getPatchRolesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.roles>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.roles>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.roles>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.roles>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRolesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roles(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRolesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.roles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.roles>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.roles>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.roles>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRolesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSchemaSnapshotQueryKey(
  options?: Parameters<typeof client.schema.snapshot.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schema', '/schema/snapshot', keyArgs] as const
}

export function getSchemaSnapshotQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.schema.snapshot.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schema.snapshot.get>>['error'], null>,
>(options?: Parameters<typeof client.schema.snapshot.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.schema.snapshot.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSchemaSnapshotQueryKey>
  >({
    queryKey: getSchemaSnapshotQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schema.snapshot.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSchemaSnapshot<
  TData = Extract<Awaited<ReturnType<typeof client.schema.snapshot.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schema.snapshot.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.schema.snapshot.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSchemaSnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schema.snapshot.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSchemaSnapshotQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSchemaSnapshot<
  TData = Extract<Awaited<ReturnType<typeof client.schema.snapshot.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schema.snapshot.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.schema.snapshot.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSchemaSnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schema.snapshot.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSchemaSnapshotQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSchemaApplyMutationKey() {
  return ['schema', '/schema/apply', 'POST'] as const
}

export function getPostSchemaApplyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.schema.apply.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.schema.apply.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.schema.apply.post>[0]
      options?: Parameters<typeof client.schema.apply.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSchemaApplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.schema.apply.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSchemaApply<
  TError = Exclude<Awaited<ReturnType<typeof client.schema.apply.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.schema.apply.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.schema.apply.post>[0]
          options?: Parameters<typeof client.schema.apply.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSchemaApplyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSchemaDiffMutationKey() {
  return ['schema', '/schema/diff', 'POST'] as const
}

export function getPostSchemaDiffMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.schema.diff.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.schema.diff.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.schema.diff.post>[0]
      options?: Parameters<typeof client.schema.diff.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSchemaDiffMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.schema.diff.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSchemaDiff<
  TError = Exclude<Awaited<ReturnType<typeof client.schema.diff.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.schema.diff.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.schema.diff.post>[0]
          options?: Parameters<typeof client.schema.diff.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSchemaDiffMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getServerInfoQueryKey() {
  return ['server', '/server/info'] as const
}

export function getServerInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.server.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.info.get>>['error'], null>,
>(options?: Parameters<typeof client.server.info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.server.info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServerInfoQueryKey>
  >({
    queryKey: getServerInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.server.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useServerInfo<
  TData = Extract<Awaited<ReturnType<typeof client.server.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.server.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServerInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.server.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServerInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServerInfo<
  TData = Extract<Awaited<ReturnType<typeof client.server.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.server.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServerInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.server.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServerInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getServerPingQueryKey() {
  return ['server', '/server/ping'] as const
}

export function getServerPingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.server.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.ping.get>>['error'], null>,
>(options?: Parameters<typeof client.server.ping.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.server.ping.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServerPingQueryKey>
  >({
    queryKey: getServerPingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.server.ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useServerPing<
  TData = Extract<Awaited<ReturnType<typeof client.server.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.ping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.server.ping.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServerPingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.server.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServerPingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServerPing<
  TData = Extract<Awaited<ReturnType<typeof client.server.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.ping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.server.ping.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServerPingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.server.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServerPingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSettingsQueryKey(options?: Parameters<typeof client.settings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['settings', '/settings', keyArgs] as const
}

export function getSettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsQueryKey>
  >({
    queryKey: getSettingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettings<
  TData = Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettings<
  TData = Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchSettingsMutationKey() {
  return ['settings', '/settings', 'PATCH'] as const
}

export function getPatchSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.settings.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.settings.patch>[0]
      options?: Parameters<typeof client.settings.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.settings.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.settings.patch>[0]
          options?: Parameters<typeof client.settings.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSettingsMutationOptions<TError, TOnMutateResult>()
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
      options?: Parameters<typeof client.users.post>[1]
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
          options?: Parameters<typeof client.users.post>[1]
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

export function getDeleteUsersMutationKey() {
  return ['users', '/users', 'DELETE'] as const
}

export function getDeleteUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.users.delete>[0]
      options?: Parameters<typeof client.users.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.users.delete>[0]
          options?: Parameters<typeof client.users.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchUsersMutationKey() {
  return ['users', '/users', 'PATCH'] as const
}

export function getPatchUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.patch>[0]
      options?: Parameters<typeof client.users.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.patch>[0]
          options?: Parameters<typeof client.users.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIdQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id}', params, keyArgs] as const
}

export function getUsersIdQueryOptions<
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
    ReturnType<typeof getUsersIdQueryKey>
  >({
    queryKey: getUsersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersId<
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
        ReturnType<typeof getUsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersId<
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
        ReturnType<typeof getUsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteUsersIdMutationKey() {
  return ['users', '/users/{id}', 'DELETE'] as const
}

export function getDeleteUsersIdMutationOptions<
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
    mutationKey: getDeleteUsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersId<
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
  const mutationDefaults = getDeleteUsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchUsersIdMutationKey() {
  return ['users', '/users/{id}', 'PATCH'] as const
}

export function getPatchUsersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersId<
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
          options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersIdTfaDisableMutationKey() {
  return ['users', '/users/{id}/tfa/disable', 'POST'] as const
}

export function getPostUsersIdTfaDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tfa']['disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['tfa']['disable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['tfa']['disable']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['tfa']['disable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersIdTfaDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).tfa.disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersIdTfaDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tfa']['disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['tfa']['disable']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['tfa']['disable']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['tfa']['disable']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersIdTfaDisableMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersInviteMutationKey() {
  return ['users', '/users/invite', 'POST'] as const
}

export function getPostUsersInviteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.invite.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.invite.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.invite.post>[0]
      options?: Parameters<typeof client.users.invite.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.invite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersInvite<
  TError = Exclude<Awaited<ReturnType<typeof client.users.invite.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.invite.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.invite.post>[0]
          options?: Parameters<typeof client.users.invite.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersInviteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersInviteAcceptMutationKey() {
  return ['users', '/users/invite/accept', 'POST'] as const
}

export function getPostUsersInviteAcceptMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.invite.accept.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.invite.accept.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.invite.accept.post>[0]
      options?: Parameters<typeof client.users.invite.accept.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersInviteAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.invite.accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersInviteAccept<
  TError = Exclude<Awaited<ReturnType<typeof client.users.invite.accept.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.invite.accept.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.users.invite.accept.post>[0]
          options?: Parameters<typeof client.users.invite.accept.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersInviteAcceptMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersMeQueryKey(options?: Parameters<typeof client.users.me.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/me', keyArgs] as const
}

export function getUsersMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(options?: Parameters<typeof client.users.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersMeQueryKey>
  >({
    queryKey: getUsersMeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchUsersMeMutationKey() {
  return ['users', '/users/me', 'PATCH'] as const
}

export function getPatchUsersMeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.patch>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.users.me.patch>[0]
      options?: Parameters<typeof client.users.me.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersMeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.patch>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.users.me.patch>[0]
          options?: Parameters<typeof client.users.me.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersMeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersMeTfaDisableMutationKey() {
  return ['users', '/users/me/tfa/disable', 'POST'] as const
}

export function getPostUsersMeTfaDisableMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.tfa.disable.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.tfa.disable.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.users.me.tfa.disable.post>[0]
      options?: Parameters<typeof client.users.me.tfa.disable.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMeTfaDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.tfa.disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersMeTfaDisable<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.tfa.disable.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.me.tfa.disable.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.users.me.tfa.disable.post>[0]
          options?: Parameters<typeof client.users.me.tfa.disable.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMeTfaDisableMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersMeTfaEnableMutationKey() {
  return ['users', '/users/me/tfa/enable', 'POST'] as const
}

export function getPostUsersMeTfaEnableMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.tfa.enable.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.tfa.enable.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.tfa.enable.post>[0]
      options?: Parameters<typeof client.users.me.tfa.enable.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMeTfaEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.tfa.enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersMeTfaEnable<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.tfa.enable.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.me.tfa.enable.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.users.me.tfa.enable.post>[0]
          options?: Parameters<typeof client.users.me.tfa.enable.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMeTfaEnableMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersMeTfaGenerateMutationKey() {
  return ['users', '/users/me/tfa/generate', 'POST'] as const
}

export function getPostUsersMeTfaGenerateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.tfa.generate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.tfa.generate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.tfa.generate.post>[0]
      options?: Parameters<typeof client.users.me.tfa.generate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMeTfaGenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.tfa.generate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersMeTfaGenerate<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.tfa.generate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.me.tfa.generate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.users.me.tfa.generate.post>[0]
          options?: Parameters<typeof client.users.me.tfa.generate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMeTfaGenerateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchUsersMeTrackPageMutationKey() {
  return ['users', '/users/me/track/page', 'PATCH'] as const
}

export function getPatchUsersMeTrackPageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.track.page.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.track.page.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.track.page.patch>[0]
      options?: Parameters<typeof client.users.me.track.page.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersMeTrackPageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.track.page.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersMeTrackPage<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.track.page.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.me.track.page.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.users.me.track.page.patch>[0]
          options?: Parameters<typeof client.users.me.track.page.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersMeTrackPageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersRegisterMutationKey() {
  return ['users', '/users/register', 'POST'] as const
}

export function getPostUsersRegisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.register.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.register.post>[0]
      options?: Parameters<typeof client.users.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.users.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.register.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.register.post>[0]
          options?: Parameters<typeof client.users.register.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersRegisterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersRegisterVerifyEmailQueryKey(
  options: Parameters<(typeof client.users.register)['verify-email']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/register/verify-email', keyArgs] as const
}

export function getUsersRegisterVerifyEmailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.users.register)['verify-email']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users.register)['verify-email']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.users.register)['verify-email']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.users.register)['verify-email']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersRegisterVerifyEmailQueryKey>
  >({
    queryKey: getUsersRegisterVerifyEmailQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.register['verify-email'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersRegisterVerifyEmail<
  TData = Extract<
    Awaited<ReturnType<(typeof client.users.register)['verify-email']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users.register)['verify-email']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.users.register)['verify-email']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersRegisterVerifyEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.users.register)['verify-email']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUsersRegisterVerifyEmailQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersRegisterVerifyEmail<
  TData = Extract<
    Awaited<ReturnType<(typeof client.users.register)['verify-email']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users.register)['verify-email']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.users.register)['verify-email']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersRegisterVerifyEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.users.register)['verify-email']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUsersRegisterVerifyEmailQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUtilsSortCollectionMutationKey() {
  return ['utils', '/utils/sort/{collection}', 'POST'] as const
}

export function getPostUtilsSortCollectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.utils.sort>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.utils.sort>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.utils.sort>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.utils.sort>['post']>[0]
      options?: Parameters<ReturnType<typeof client.utils.sort>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUtilsSortCollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.utils.sort(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUtilsSortCollection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.utils.sort>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.utils.sort>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.utils.sort>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.utils.sort>['post']>[0]
          options?: Parameters<ReturnType<typeof client.utils.sort>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUtilsSortCollectionMutationOptions<TError, TOnMutateResult>(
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

export function getPostUtilsImportMutationKey() {
  return ['utils', '/utils/import', 'POST'] as const
}

export function getPostUtilsImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.utils.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.utils.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.utils.import.post>[0]
      options?: Parameters<typeof client.utils.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUtilsImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.utils.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUtilsImport<
  TError = Exclude<Awaited<ReturnType<typeof client.utils.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.utils.import.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.utils.import.post>[0]
          options?: Parameters<typeof client.utils.import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUtilsImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUtilsImportCollectionMutationKey() {
  return ['utils', '/utils/import/{collection}', 'POST'] as const
}

export function getPostUtilsImportCollectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.utils.import>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.utils.import>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.utils.import>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.utils.import>['post']>[0]
      options?: Parameters<ReturnType<typeof client.utils.import>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUtilsImportCollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.utils.import(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUtilsImportCollection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.utils.import>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.utils.import>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.utils.import>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.utils.import>['post']>[0]
          options?: Parameters<ReturnType<typeof client.utils.import>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUtilsImportCollectionMutationOptions<TError, TOnMutateResult>(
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

export function getPostUtilsExportCollectionMutationKey() {
  return ['utils', '/utils/export/{collection}', 'POST'] as const
}

export function getPostUtilsExportCollectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.utils.export>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.utils.export>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.utils.export>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.utils.export>['post']>[0]
      options?: Parameters<ReturnType<typeof client.utils.export>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUtilsExportCollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.utils.export(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUtilsExportCollection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.utils.export>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.utils.export>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.utils.export>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.utils.export>['post']>[0]
          options?: Parameters<ReturnType<typeof client.utils.export>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUtilsExportCollectionMutationOptions<TError, TOnMutateResult>(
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

export function getPostUtilsCacheClearMutationKey() {
  return ['utils', '/utils/cache/clear', 'POST'] as const
}

export function getPostUtilsCacheClearMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.utils.cache.clear.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.utils.cache.clear.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.utils.cache.clear.post>[0]
      options?: Parameters<typeof client.utils.cache.clear.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUtilsCacheClearMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.utils.cache.clear.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUtilsCacheClear<
  TError = Exclude<Awaited<ReturnType<typeof client.utils.cache.clear.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.utils.cache.clear.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.utils.cache.clear.post>[0]
          options?: Parameters<typeof client.utils.cache.clear.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUtilsCacheClearMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUtilsRandomStringQueryKey(
  options?: Parameters<typeof client.utils.random.string.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['utils', '/utils/random/string', keyArgs] as const
}

export function getUtilsRandomStringQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.utils.random.string.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.utils.random.string.get>>['error'], null>,
>(options?: Parameters<typeof client.utils.random.string.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.utils.random.string.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUtilsRandomStringQueryKey>
  >({
    queryKey: getUtilsRandomStringQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.utils.random.string.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUtilsRandomString<
  TData = Extract<
    Awaited<ReturnType<typeof client.utils.random.string.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.utils.random.string.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.utils.random.string.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUtilsRandomStringQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.utils.random.string.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUtilsRandomStringQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUtilsRandomString<
  TData = Extract<
    Awaited<ReturnType<typeof client.utils.random.string.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.utils.random.string.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.utils.random.string.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUtilsRandomStringQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.utils.random.string.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUtilsRandomStringQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVersionsQueryKey(options?: Parameters<typeof client.versions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['versions', '/versions', keyArgs] as const
}

export function getVersionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.versions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.versions.get>>['error'], null>,
>(options?: Parameters<typeof client.versions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.versions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVersionsQueryKey>
  >({
    queryKey: getVersionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.versions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersions<
  TData = Extract<Awaited<ReturnType<typeof client.versions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.versions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.versions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.versions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVersionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVersions<
  TData = Extract<Awaited<ReturnType<typeof client.versions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.versions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.versions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.versions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVersionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostVersionsMutationKey() {
  return ['versions', '/versions', 'POST'] as const
}

export function getPostVersionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.versions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.versions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.versions.post>[0]
      options?: Parameters<typeof client.versions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersions<
  TError = Exclude<Awaited<ReturnType<typeof client.versions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.versions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.versions.post>[0]
          options?: Parameters<typeof client.versions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteVersionsMutationKey() {
  return ['versions', '/versions', 'DELETE'] as const
}

export function getDeleteVersionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.versions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.versions.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.versions.delete>[0]
      options?: Parameters<typeof client.versions.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.versions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVersions<
  TError = Exclude<Awaited<ReturnType<typeof client.versions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.versions.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.versions.delete>[0]
          options?: Parameters<typeof client.versions.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVersionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchVersionsMutationKey() {
  return ['versions', '/versions', 'PATCH'] as const
}

export function getPatchVersionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.versions.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.versions.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.versions.patch>[0]
      options?: Parameters<typeof client.versions.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.versions.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchVersions<
  TError = Exclude<Awaited<ReturnType<typeof client.versions.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.versions.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.versions.patch>[0]
          options?: Parameters<typeof client.versions.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchVersionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVersionsIdQueryKey(
  params: Parameters<typeof client.versions>[0],
  options?: Parameters<ReturnType<typeof client.versions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['versions', '/versions/{id}', params, keyArgs] as const
}

export function getVersionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.versions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.versions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.versions>[0],
  options?: Parameters<ReturnType<typeof client.versions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.versions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionsIdQueryKey>
  >({
    queryKey: getVersionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .versions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVersionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.versions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.versions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.versions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.versions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.versions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVersionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVersionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.versions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.versions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.versions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.versions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.versions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVersionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteVersionsIdMutationKey() {
  return ['versions', '/versions/{id}', 'DELETE'] as const
}

export function getDeleteVersionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.versions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.versions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.versions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.versions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.versions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVersionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.versions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVersionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.versions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.versions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.versions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.versions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.versions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVersionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchVersionsIdMutationKey() {
  return ['versions', '/versions/{id}', 'PATCH'] as const
}

export function getPatchVersionsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.versions>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.versions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.versions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.versions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.versions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVersionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.versions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchVersionsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.versions>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.versions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.versions>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.versions>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.versions>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchVersionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostVersionsIdSaveMutationKey() {
  return ['versions', '/versions/{id}/save', 'POST'] as const
}

export function getPostVersionsIdSaveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.versions>['save']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.versions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.versions>['save']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.versions>['save']['post']>[0]
      options?: Parameters<ReturnType<typeof client.versions>['save']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionsIdSaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.versions(params).save.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionsIdSave<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.versions>['save']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.versions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.versions>['save']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.versions>['save']['post']>[0]
          options?: Parameters<ReturnType<typeof client.versions>['save']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionsIdSaveMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVersionsIdCompareQueryKey(params: Parameters<typeof client.versions>[0]) {
  return ['versions', '/versions/{id}/compare', params] as const
}

export function getVersionsIdCompareQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.versions>['compare']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.versions>['compare']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.versions>[0],
  options?: Parameters<ReturnType<typeof client.versions>['compare']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.versions>['compare']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionsIdCompareQueryKey>
  >({
    queryKey: getVersionsIdCompareQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .versions(params)
        .compare.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVersionsIdCompare<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.versions>['compare']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.versions>['compare']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.versions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.versions>['compare']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionsIdCompareQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.versions>['compare']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVersionsIdCompareQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVersionsIdCompare<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.versions>['compare']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.versions>['compare']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.versions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.versions>['compare']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionsIdCompareQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.versions>['compare']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVersionsIdCompareQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostVersionsIdPromoteMutationKey() {
  return ['versions', '/versions/{id}/promote', 'POST'] as const
}

export function getPostVersionsIdPromoteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.versions>['promote']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.versions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.versions>['promote']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.versions>['promote']['post']>[0]
      options?: Parameters<ReturnType<typeof client.versions>['promote']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionsIdPromoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.versions(params).promote.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionsIdPromote<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.versions>['promote']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.versions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.versions>['promote']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.versions>['promote']['post']>[0]
          options?: Parameters<ReturnType<typeof client.versions>['promote']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionsIdPromoteMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
