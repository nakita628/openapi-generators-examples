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

export function getAdvancedKey() {
  return ['advanced'] as const
}

export function getAgentsKey() {
  return ['agents'] as const
}

export function getAliasesKey() {
  return ['aliases'] as const
}

export function getAuthKey() {
  return ['auth'] as const
}

export function getAuthTokensKey() {
  return ['auth-tokens'] as const
}

export function getDashboardsKey() {
  return ['dashboards'] as const
}

export function getDbKey() {
  return ['db'] as const
}

export function getExportsKey() {
  return ['exports'] as const
}

export function getHepsubsKey() {
  return ['hepsubs'] as const
}

export function getImportsKey() {
  return ['imports'] as const
}

export function getIntegrationsKey() {
  return ['integrations'] as const
}

export function getIpaliasesKey() {
  return ['ipaliases'] as const
}

export function getLogsKey() {
  return ['logs'] as const
}

export function getMappingsKey() {
  return ['mappings'] as const
}

export function getMeKey() {
  return ['me'] as const
}

export function getMessagesKey() {
  return ['messages'] as const
}

export function getModulesKey() {
  return ['modules'] as const
}

export function getOpenapiJsonKey() {
  return ['openapi.json'] as const
}

export function getScriptsKey() {
  return ['scripts'] as const
}

export function getStatisticsKey() {
  return ['statistics'] as const
}

export function getStreamKey() {
  return ['stream'] as const
}

export function getTransactionsKey() {
  return ['transactions'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getPostAuthSessionsMutationKey() {
  return ['auth', '/auth/sessions', 'POST'] as const
}

export function getPostAuthSessionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.sessions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.sessions.post>[0]
      options?: Parameters<typeof client.auth.sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.sessions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.sessions.post>[0]
          options?: Parameters<typeof client.auth.sessions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthSessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAuthSessionsSessionIdMutationKey() {
  return ['auth', '/auth/sessions/{sessionId}', 'DELETE'] as const
}

export function getDeleteAuthSessionsSessionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.sessions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.auth.sessions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.auth.sessions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthSessionsSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.sessions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.sessions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.sessions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.auth.sessions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.auth.sessions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAuthSessionsSessionIdMutationOptions<TError, TOnMutateResult>(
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

export function getAuthProvidersQueryKey() {
  return ['auth', '/auth/providers'] as const
}

export function getAuthProvidersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.auth.providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.providers.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.providers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.auth.providers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthProvidersQueryKey>
  >({
    queryKey: getAuthProvidersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthProviders<
  TData = Extract<Awaited<ReturnType<typeof client.auth.providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.providers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthProviders<
  TData = Extract<Awaited<ReturnType<typeof client.auth.providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.providers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAuthOauth2ProviderRedirectQueryKey(
  params: Parameters<typeof client.auth.oauth2>[0],
) {
  return ['auth', '/auth/oauth2/{provider}/redirect', params] as const
}

export function getAuthOauth2ProviderRedirectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.oauth2>['redirect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.oauth2>['redirect']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.oauth2>[0],
  options?: Parameters<ReturnType<typeof client.auth.oauth2>['redirect']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.oauth2>['redirect']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthOauth2ProviderRedirectQueryKey>
  >({
    queryKey: getAuthOauth2ProviderRedirectQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth
        .oauth2(params)
        .redirect.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAuthOauth2ProviderRedirect<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.oauth2>['redirect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.oauth2>['redirect']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.oauth2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.oauth2>['redirect']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthOauth2ProviderRedirectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.auth.oauth2>['redirect']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuthOauth2ProviderRedirectQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuthOauth2ProviderRedirect<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.oauth2>['redirect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.oauth2>['redirect']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.oauth2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.oauth2>['redirect']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthOauth2ProviderRedirectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.auth.oauth2>['redirect']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuthOauth2ProviderRedirectQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAuthOauth2ProviderCallbackQueryKey(
  params: Parameters<typeof client.auth.oauth2>[0],
) {
  return ['auth', '/auth/oauth2/{provider}/callback', params] as const
}

export function getAuthOauth2ProviderCallbackQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.oauth2>['callback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.oauth2>['callback']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.oauth2>[0],
  options?: Parameters<ReturnType<typeof client.auth.oauth2>['callback']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.oauth2>['callback']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthOauth2ProviderCallbackQueryKey>
  >({
    queryKey: getAuthOauth2ProviderCallbackQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth
        .oauth2(params)
        .callback.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAuthOauth2ProviderCallback<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.oauth2>['callback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.oauth2>['callback']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.oauth2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.oauth2>['callback']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthOauth2ProviderCallbackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.auth.oauth2>['callback']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuthOauth2ProviderCallbackQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuthOauth2ProviderCallback<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.oauth2>['callback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.oauth2>['callback']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.oauth2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.oauth2>['callback']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthOauth2ProviderCallbackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.auth.oauth2>['callback']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuthOauth2ProviderCallbackQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAuthOauth2TokenMutationKey() {
  return ['auth', '/auth/oauth2/token', 'POST'] as const
}

export function getPostAuthOauth2TokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.oauth2.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.oauth2.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.oauth2.token.post>[0]
      options?: Parameters<typeof client.auth.oauth2.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthOauth2TokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.oauth2.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthOauth2Token<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.oauth2.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.oauth2.token.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.oauth2.token.post>[0]
          options?: Parameters<typeof client.auth.oauth2.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthOauth2TokenMutationOptions<TError, TOnMutateResult>()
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
      options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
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

export function getMeQueryKey() {
  return ['me', '/me'] as const
}

export function getMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(options?: Parameters<typeof client.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeQueryKey>
  >({
    queryKey: getMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeSettingsQueryKey() {
  return ['me', '/me/settings'] as const
}

export function getMeSettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.settings.get>>['error'], null>,
>(options?: Parameters<typeof client.me.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeSettingsQueryKey>
  >({
    queryKey: getMeSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMeSettings<
  TData = Extract<Awaited<ReturnType<typeof client.me.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMeSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeSettings<
  TData = Extract<Awaited<ReturnType<typeof client.me.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMeSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutMeSettingsCategoryMutationKey() {
  return ['me', '/me/settings/{category}', 'PUT'] as const
}

export function getPutMeSettingsCategoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.settings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.settings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.settings>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.me.settings>['put']>[0]
      options?: Parameters<ReturnType<typeof client.me.settings>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMeSettingsCategoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.settings(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMeSettingsCategory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.settings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.me.settings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.me.settings>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.me.settings>['put']>[0]
          options?: Parameters<ReturnType<typeof client.me.settings>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMeSettingsCategoryMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMeSettingsCategoryMutationKey() {
  return ['me', '/me/settings/{category}', 'DELETE'] as const
}

export function getDeleteMeSettingsCategoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.settings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.settings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.settings>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.me.settings>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.me.settings>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMeSettingsCategoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.settings(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMeSettingsCategory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.settings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.me.settings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.me.settings>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.me.settings>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.me.settings>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMeSettingsCategoryMutationOptions<TError, TOnMutateResult>(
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

export function getTransactionsQueryKey(options?: Parameters<typeof client.transactions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transactions', '/transactions', keyArgs] as const
}

export function getTransactionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get>>['error'], null>,
>(options?: Parameters<typeof client.transactions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTransactionsQueryKey>
  >({
    queryKey: getTransactionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.transactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTransactions<
  TData = Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTransactions<
  TData = Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTransactionsSearchMutationKey() {
  return ['transactions', '/transactions/search', 'POST'] as const
}

export function getPostTransactionsSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transactions.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transactions.search.post>[0]
      options?: Parameters<typeof client.transactions.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTransactionsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.transactions.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.transactions.search.post>[0]
          options?: Parameters<typeof client.transactions.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTransactionsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTransactionsMessagesMutationKey() {
  return ['transactions', '/transactions/messages', 'POST'] as const
}

export function getPostTransactionsMessagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transactions.messages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transactions.messages.post>[0]
      options?: Parameters<typeof client.transactions.messages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionsMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions.messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTransactionsMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.transactions.messages.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.transactions.messages.post>[0]
          options?: Parameters<typeof client.transactions.messages.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTransactionsMessagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMessagesMessageIdQueryKey(params: Parameters<typeof client.messages>[0]) {
  return ['messages', '/messages/{messageId}', params] as const
}

export function getMessagesMessageIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.messages>[0],
  options?: Parameters<ReturnType<typeof client.messages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagesMessageIdQueryKey>
  >({
    queryKey: getMessagesMessageIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .messages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMessagesMessageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagesMessageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMessagesMessageIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMessagesMessageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagesMessageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMessagesMessageIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMessagesMessageIdDecodedQueryKey(params: Parameters<typeof client.messages>[0]) {
  return ['messages', '/messages/{messageId}/decoded', params] as const
}

export function getMessagesMessageIdDecodedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['decoded']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['decoded']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messages>[0],
  options?: Parameters<ReturnType<typeof client.messages>['decoded']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['decoded']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagesMessageIdDecodedQueryKey>
  >({
    queryKey: getMessagesMessageIdDecodedQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .messages(params)
        .decoded.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMessagesMessageIdDecoded<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['decoded']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['decoded']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messages>['decoded']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagesMessageIdDecodedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messages>['decoded']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMessagesMessageIdDecodedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMessagesMessageIdDecoded<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['decoded']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['decoded']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messages>['decoded']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagesMessageIdDecodedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messages>['decoded']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMessagesMessageIdDecodedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTransactionsQosMutationKey() {
  return ['transactions', '/transactions/qos', 'POST'] as const
}

export function getPostTransactionsQosMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.qos.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transactions.qos.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transactions.qos.post>[0]
      options?: Parameters<typeof client.transactions.qos.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionsQosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions.qos.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTransactionsQos<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.qos.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.transactions.qos.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.transactions.qos.post>[0]
          options?: Parameters<typeof client.transactions.qos.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTransactionsQosMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostExportsMutationKey() {
  return ['exports', '/exports', 'POST'] as const
}

export function getPostExportsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.exports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.exports.post>[0]
      options?: Parameters<typeof client.exports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.exports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostExports<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.exports.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.exports.post>[0]
          options?: Parameters<typeof client.exports.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostExportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getExportsExportIdQueryKey(params: Parameters<typeof client.exports>[0]) {
  return ['exports', '/exports/{exportId}', params] as const
}

export function getExportsExportIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.exports>[0],
  options?: Parameters<ReturnType<typeof client.exports>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExportsExportIdQueryKey>
  >({
    queryKey: getExportsExportIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .exports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useExportsExportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.exports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportsExportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.exports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExportsExportIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExportsExportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.exports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportsExportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.exports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExportsExportIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getExportsExportIdDownloadQueryKey(params: Parameters<typeof client.exports>[0]) {
  return ['exports', '/exports/{exportId}/download', params] as const
}

export function getExportsExportIdDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.exports>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.exports>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.exports>[0],
  options?: Parameters<ReturnType<typeof client.exports>['download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.exports>['download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportsExportIdDownloadQueryKey>
  >({
    queryKey: getExportsExportIdDownloadQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .exports(params)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useExportsExportIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.exports>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.exports>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.exports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.exports>['download']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportsExportIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.exports>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExportsExportIdDownloadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExportsExportIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.exports>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.exports>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.exports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.exports>['download']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportsExportIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.exports>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExportsExportIdDownloadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostImportsPcapMutationKey() {
  return ['imports', '/imports/pcap', 'POST'] as const
}

export function getPostImportsPcapMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.imports.pcap.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.imports.pcap.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.imports.pcap.post>[0]
      options?: Parameters<typeof client.imports.pcap.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImportsPcapMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.imports.pcap.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImportsPcap<
  TError = Exclude<Awaited<ReturnType<typeof client.imports.pcap.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.imports.pcap.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.imports.pcap.post>[0]
          options?: Parameters<typeof client.imports.pcap.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostImportsPcapMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDashboardsQueryKey(options?: Parameters<typeof client.dashboards.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dashboards', '/dashboards', keyArgs] as const
}

export function getDashboardsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dashboards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dashboards.get>>['error'], null>,
>(options?: Parameters<typeof client.dashboards.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dashboards.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDashboardsQueryKey>
  >({
    queryKey: getDashboardsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dashboards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDashboards<
  TData = Extract<Awaited<ReturnType<typeof client.dashboards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dashboards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dashboards.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dashboards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDashboardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDashboards<
  TData = Extract<Awaited<ReturnType<typeof client.dashboards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dashboards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dashboards.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dashboards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDashboardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDashboardsMutationKey() {
  return ['dashboards', '/dashboards', 'POST'] as const
}

export function getPostDashboardsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dashboards.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dashboards.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dashboards.post>[0]
      options?: Parameters<typeof client.dashboards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDashboardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDashboards<
  TError = Exclude<Awaited<ReturnType<typeof client.dashboards.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.dashboards.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.dashboards.post>[0]
          options?: Parameters<typeof client.dashboards.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDashboardsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDashboardsDashboardIdQueryKey(params: Parameters<typeof client.dashboards>[0]) {
  return ['dashboards', '/dashboards/{dashboardId}', params] as const
}

export function getDashboardsDashboardIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: Parameters<ReturnType<typeof client.dashboards>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDashboardsDashboardIdQueryKey>
  >({
    queryKey: getDashboardsDashboardIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dashboards(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDashboardsDashboardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardsDashboardIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dashboards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDashboardsDashboardIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDashboardsDashboardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardsDashboardIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dashboards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDashboardsDashboardIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDashboardsDashboardIdMutationKey() {
  return ['dashboards', '/dashboards/{dashboardId}', 'PUT'] as const
}

export function getPutDashboardsDashboardIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dashboards>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dashboards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dashboards>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dashboards>['put']>[0]
      options?: Parameters<ReturnType<typeof client.dashboards>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDashboardsDashboardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboards(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDashboardsDashboardId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dashboards>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboards>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dashboards>['put']>[0]
          options?: Parameters<ReturnType<typeof client.dashboards>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDashboardsDashboardIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDashboardsDashboardIdMutationKey() {
  return ['dashboards', '/dashboards/{dashboardId}', 'DELETE'] as const
}

export function getDeleteDashboardsDashboardIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dashboards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dashboards>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.dashboards>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.dashboards>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDashboardsDashboardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboards(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDashboardsDashboardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboards>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.dashboards>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.dashboards>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDashboardsDashboardIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostMeDashboardsResetMutationKey() {
  return ['me', '/me/dashboards/reset', 'POST'] as const
}

export function getPostMeDashboardsResetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.me.dashboards.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.me.dashboards.reset.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.me.dashboards.reset.post>[0]
      options?: Parameters<typeof client.me.dashboards.reset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMeDashboardsResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.dashboards.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMeDashboardsReset<
  TError = Exclude<Awaited<ReturnType<typeof client.me.dashboards.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.me.dashboards.reset.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.me.dashboards.reset.post>[0]
          options?: Parameters<typeof client.me.dashboards.reset.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMeDashboardsResetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMappingsQueryKey(options?: Parameters<typeof client.mappings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mappings', '/mappings', keyArgs] as const
}

export function getMappingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.mappings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mappings.get>>['error'], null>,
>(options?: Parameters<typeof client.mappings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.mappings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMappingsQueryKey>
  >({
    queryKey: getMappingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mappings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMappings<
  TData = Extract<Awaited<ReturnType<typeof client.mappings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mappings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mappings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMappingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mappings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMappingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMappings<
  TData = Extract<Awaited<ReturnType<typeof client.mappings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mappings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mappings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMappingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mappings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMappingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMappingsMutationKey() {
  return ['mappings', '/mappings', 'POST'] as const
}

export function getPostMappingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mappings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mappings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mappings.post>[0]
      options?: Parameters<typeof client.mappings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMappingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mappings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMappings<
  TError = Exclude<Awaited<ReturnType<typeof client.mappings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.mappings.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.mappings.post>[0]
          options?: Parameters<typeof client.mappings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMappingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMappingsMappingIdQueryKey(params: Parameters<typeof client.mappings>[0]) {
  return ['mappings', '/mappings/{mappingId}', params] as const
}

export function getMappingsMappingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mappings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mappings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.mappings>[0],
  options?: Parameters<ReturnType<typeof client.mappings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mappings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMappingsMappingIdQueryKey>
  >({
    queryKey: getMappingsMappingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .mappings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMappingsMappingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mappings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mappings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.mappings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mappings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMappingsMappingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.mappings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMappingsMappingIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMappingsMappingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mappings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mappings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.mappings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mappings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMappingsMappingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.mappings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMappingsMappingIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutMappingsMappingIdMutationKey() {
  return ['mappings', '/mappings/{mappingId}', 'PUT'] as const
}

export function getPutMappingsMappingIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mappings>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.mappings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mappings>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.mappings>['put']>[0]
      options?: Parameters<ReturnType<typeof client.mappings>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMappingsMappingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mappings(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMappingsMappingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mappings>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.mappings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mappings>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.mappings>['put']>[0]
          options?: Parameters<ReturnType<typeof client.mappings>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMappingsMappingIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMappingsMappingIdMutationKey() {
  return ['mappings', '/mappings/{mappingId}', 'DELETE'] as const
}

export function getDeleteMappingsMappingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mappings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.mappings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mappings>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.mappings>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.mappings>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMappingsMappingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mappings(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMappingsMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mappings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.mappings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mappings>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.mappings>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.mappings>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMappingsMappingIdMutationOptions<TError, TOnMutateResult>(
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

export function getMappingsFieldsQueryKey(
  options: Parameters<typeof client.mappings.fields.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mappings', '/mappings/fields', keyArgs] as const
}

export function getMappingsFieldsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.mappings.fields.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mappings.fields.get>>['error'], null>,
>(options: Parameters<typeof client.mappings.fields.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.mappings.fields.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMappingsFieldsQueryKey>
  >({
    queryKey: getMappingsFieldsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mappings.fields.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMappingsFields<
  TData = Extract<Awaited<ReturnType<typeof client.mappings.fields.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mappings.fields.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mappings.fields.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMappingsFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.mappings.fields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMappingsFieldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMappingsFields<
  TData = Extract<Awaited<ReturnType<typeof client.mappings.fields.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mappings.fields.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mappings.fields.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMappingsFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.mappings.fields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMappingsFieldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHepsubsQueryKey(options?: Parameters<typeof client.hepsubs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hepsubs', '/hepsubs', keyArgs] as const
}

export function getHepsubsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hepsubs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hepsubs.get>>['error'], null>,
>(options?: Parameters<typeof client.hepsubs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hepsubs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHepsubsQueryKey>
  >({
    queryKey: getHepsubsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hepsubs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHepsubs<
  TData = Extract<Awaited<ReturnType<typeof client.hepsubs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hepsubs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hepsubs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHepsubsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hepsubs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHepsubsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHepsubs<
  TData = Extract<Awaited<ReturnType<typeof client.hepsubs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hepsubs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hepsubs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHepsubsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hepsubs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHepsubsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostHepsubsMutationKey() {
  return ['hepsubs', '/hepsubs', 'POST'] as const
}

export function getPostHepsubsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.hepsubs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.hepsubs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.hepsubs.post>[0]
      options?: Parameters<typeof client.hepsubs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHepsubsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hepsubs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHepsubs<
  TError = Exclude<Awaited<ReturnType<typeof client.hepsubs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.hepsubs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.hepsubs.post>[0]
          options?: Parameters<typeof client.hepsubs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostHepsubsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHepsubsHepsubIdQueryKey(params: Parameters<typeof client.hepsubs>[0]) {
  return ['hepsubs', '/hepsubs/{hepsubId}', params] as const
}

export function getHepsubsHepsubIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hepsubs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hepsubs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.hepsubs>[0],
  options?: Parameters<ReturnType<typeof client.hepsubs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.hepsubs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHepsubsHepsubIdQueryKey>
  >({
    queryKey: getHepsubsHepsubIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .hepsubs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHepsubsHepsubId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hepsubs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hepsubs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.hepsubs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.hepsubs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHepsubsHepsubIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hepsubs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHepsubsHepsubIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHepsubsHepsubId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hepsubs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hepsubs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.hepsubs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.hepsubs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHepsubsHepsubIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hepsubs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHepsubsHepsubIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutHepsubsHepsubIdMutationKey() {
  return ['hepsubs', '/hepsubs/{hepsubId}', 'PUT'] as const
}

export function getPutHepsubsHepsubIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hepsubs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.hepsubs>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.hepsubs>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.hepsubs>['put']>[0]
      options?: Parameters<ReturnType<typeof client.hepsubs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutHepsubsHepsubIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hepsubs(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutHepsubsHepsubId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hepsubs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.hepsubs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.hepsubs>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.hepsubs>['put']>[0]
          options?: Parameters<ReturnType<typeof client.hepsubs>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutHepsubsHepsubIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteHepsubsHepsubIdMutationKey() {
  return ['hepsubs', '/hepsubs/{hepsubId}', 'DELETE'] as const
}

export function getDeleteHepsubsHepsubIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hepsubs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.hepsubs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hepsubs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.hepsubs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.hepsubs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteHepsubsHepsubIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hepsubs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteHepsubsHepsubId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hepsubs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.hepsubs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.hepsubs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.hepsubs>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.hepsubs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteHepsubsHepsubIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAliasesQueryKey(options?: Parameters<typeof client.aliases.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aliases', '/aliases', keyArgs] as const
}

export function getAliasesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.aliases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.get>>['error'], null>,
>(options?: Parameters<typeof client.aliases.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.aliases.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAliasesQueryKey>
  >({
    queryKey: getAliasesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.aliases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAliases<
  TData = Extract<Awaited<ReturnType<typeof client.aliases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.aliases.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.aliases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAliasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAliases<
  TData = Extract<Awaited<ReturnType<typeof client.aliases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.aliases.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.aliases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAliasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAliasesMutationKey() {
  return ['aliases', '/aliases', 'POST'] as const
}

export function getPostAliasesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.aliases.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.aliases.post>[0]
      options?: Parameters<typeof client.aliases.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAliasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.aliases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAliases<
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.aliases.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.aliases.post>[0]
          options?: Parameters<typeof client.aliases.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAliasesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAliasesAliasIdMutationKey() {
  return ['aliases', '/aliases/{aliasId}', 'PUT'] as const
}

export function getPutAliasesAliasIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.aliases>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.aliases>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.aliases>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.aliases>['put']>[0]
      options?: Parameters<ReturnType<typeof client.aliases>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAliasesAliasIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.aliases(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAliasesAliasId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.aliases>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.aliases>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.aliases>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.aliases>['put']>[0]
          options?: Parameters<ReturnType<typeof client.aliases>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAliasesAliasIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAliasesAliasIdMutationKey() {
  return ['aliases', '/aliases/{aliasId}', 'DELETE'] as const
}

export function getDeleteAliasesAliasIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.aliases>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.aliases>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.aliases>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.aliases>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.aliases>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAliasesAliasIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.aliases(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAliasesAliasId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.aliases>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.aliases>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.aliases>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.aliases>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.aliases>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAliasesAliasIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIpaliasesQueryKey(options?: Parameters<typeof client.ipaliases.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ipaliases', '/ipaliases', keyArgs] as const
}

export function getIpaliasesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ipaliases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipaliases.get>>['error'], null>,
>(options?: Parameters<typeof client.ipaliases.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ipaliases.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpaliasesQueryKey>
  >({
    queryKey: getIpaliasesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ipaliases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIpaliases<
  TData = Extract<Awaited<ReturnType<typeof client.ipaliases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipaliases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ipaliases.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpaliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipaliases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpaliasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpaliases<
  TData = Extract<Awaited<ReturnType<typeof client.ipaliases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipaliases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ipaliases.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpaliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipaliases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpaliasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIpaliasesMutationKey() {
  return ['ipaliases', '/ipaliases', 'POST'] as const
}

export function getPostIpaliasesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ipaliases.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ipaliases.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ipaliases.post>[0]
      options?: Parameters<typeof client.ipaliases.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpaliasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipaliases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIpaliases<
  TError = Exclude<Awaited<ReturnType<typeof client.ipaliases.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ipaliases.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ipaliases.post>[0]
          options?: Parameters<typeof client.ipaliases.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIpaliasesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutIpaliasesAliasIdMutationKey() {
  return ['ipaliases', '/ipaliases/{aliasId}', 'PUT'] as const
}

export function getPutIpaliasesAliasIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipaliases>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ipaliases>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipaliases>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ipaliases>['put']>[0]
      options?: Parameters<ReturnType<typeof client.ipaliases>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIpaliasesAliasIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipaliases(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIpaliasesAliasId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipaliases>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ipaliases>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipaliases>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ipaliases>['put']>[0]
          options?: Parameters<ReturnType<typeof client.ipaliases>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIpaliasesAliasIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIpaliasesAliasIdMutationKey() {
  return ['ipaliases', '/ipaliases/{aliasId}', 'DELETE'] as const
}

export function getDeleteIpaliasesAliasIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipaliases>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ipaliases>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ipaliases>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ipaliases>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ipaliases>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIpaliasesAliasIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ipaliases(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIpaliasesAliasId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipaliases>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ipaliases>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ipaliases>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ipaliases>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.ipaliases>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIpaliasesAliasIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdvancedQueryKey(options?: Parameters<typeof client.advanced.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['advanced', '/advanced', keyArgs] as const
}

export function getAdvancedQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.advanced.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.advanced.get>>['error'], null>,
>(options?: Parameters<typeof client.advanced.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.advanced.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdvancedQueryKey>
  >({
    queryKey: getAdvancedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.advanced.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdvanced<
  TData = Extract<Awaited<ReturnType<typeof client.advanced.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.advanced.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.advanced.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdvancedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.advanced.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdvancedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdvanced<
  TData = Extract<Awaited<ReturnType<typeof client.advanced.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.advanced.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.advanced.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdvancedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.advanced.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdvancedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAdvancedMutationKey() {
  return ['advanced', '/advanced', 'POST'] as const
}

export function getPostAdvancedMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.advanced.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.advanced.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.advanced.post>[0]
      options?: Parameters<typeof client.advanced.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdvancedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.advanced.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdvanced<
  TError = Exclude<Awaited<ReturnType<typeof client.advanced.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.advanced.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.advanced.post>[0]
          options?: Parameters<typeof client.advanced.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdvancedMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdvancedGuidQueryKey(params: Parameters<typeof client.advanced>[0]) {
  return ['advanced', '/advanced/{guid}', params] as const
}

export function getAdvancedGuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.advanced>[0],
  options?: Parameters<ReturnType<typeof client.advanced>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdvancedGuidQueryKey>
  >({
    queryKey: getAdvancedGuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .advanced(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdvancedGuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.advanced>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdvancedGuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.advanced>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdvancedGuidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdvancedGuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.advanced>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdvancedGuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.advanced>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdvancedGuidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAdvancedGuidMutationKey() {
  return ['advanced', '/advanced/{guid}', 'PUT'] as const
}

export function getPutAdvancedGuidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.advanced>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.advanced>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.advanced>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.advanced>['put']>[0]
      options?: Parameters<ReturnType<typeof client.advanced>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdvancedGuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.advanced(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdvancedGuid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.advanced>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.advanced>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.advanced>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.advanced>['put']>[0]
          options?: Parameters<ReturnType<typeof client.advanced>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdvancedGuidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAdvancedGuidMutationKey() {
  return ['advanced', '/advanced/{guid}', 'DELETE'] as const
}

export function getDeleteAdvancedGuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.advanced>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.advanced>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.advanced>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.advanced>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.advanced>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdvancedGuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.advanced(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdvancedGuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.advanced>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.advanced>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.advanced>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.advanced>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.advanced>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdvancedGuidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getScriptsQueryKey(options?: Parameters<typeof client.scripts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scripts', '/scripts', keyArgs] as const
}

export function getScriptsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.scripts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.get>>['error'], null>,
>(options?: Parameters<typeof client.scripts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.scripts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScriptsQueryKey>
  >({
    queryKey: getScriptsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scripts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useScripts<
  TData = Extract<Awaited<ReturnType<typeof client.scripts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scripts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scripts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getScriptsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScripts<
  TData = Extract<Awaited<ReturnType<typeof client.scripts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scripts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scripts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getScriptsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostScriptsMutationKey() {
  return ['scripts', '/scripts', 'POST'] as const
}

export function getPostScriptsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.scripts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.scripts.post>[0]
      options?: Parameters<typeof client.scripts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScriptsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scripts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScripts<
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.scripts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.scripts.post>[0]
          options?: Parameters<typeof client.scripts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScriptsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getScriptsScriptIdQueryKey(params: Parameters<typeof client.scripts>[0]) {
  return ['scripts', '/scripts/{scriptId}', params] as const
}

export function getScriptsScriptIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.scripts>[0],
  options?: Parameters<ReturnType<typeof client.scripts>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScriptsScriptIdQueryKey>
  >({
    queryKey: getScriptsScriptIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .scripts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScriptsScriptId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.scripts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsScriptIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getScriptsScriptIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScriptsScriptId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.scripts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScriptsScriptIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getScriptsScriptIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutScriptsScriptIdMutationKey() {
  return ['scripts', '/scripts/{scriptId}', 'PUT'] as const
}

export function getPutScriptsScriptIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scripts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scripts>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.scripts>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.scripts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.scripts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutScriptsScriptIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scripts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutScriptsScriptId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scripts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scripts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scripts>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.scripts>['put']>[0]
          options?: Parameters<ReturnType<typeof client.scripts>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutScriptsScriptIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteScriptsScriptIdMutationKey() {
  return ['scripts', '/scripts/{scriptId}', 'DELETE'] as const
}

export function getDeleteScriptsScriptIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scripts>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scripts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scripts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.scripts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.scripts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteScriptsScriptIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scripts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteScriptsScriptId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scripts>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scripts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scripts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.scripts>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.scripts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteScriptsScriptIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOpenapiJsonQueryKey() {
  return ['openapi.json', '/openapi.json'] as const
}

export function getOpenapiJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['openapi.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['openapi.json']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['openapi.json']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOpenapiJsonQueryKey>
  >({
    queryKey: getOpenapiJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['openapi.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOpenapiJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['openapi.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOpenapiJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['openapi.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOpenapiJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOpenapiJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['openapi.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOpenapiJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['openapi.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOpenapiJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAuthTokensQueryKey(
  options?: Parameters<(typeof client)['auth-tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth-tokens', '/auth-tokens', keyArgs] as const
}

export function getAuthTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['auth-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['auth-tokens']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['auth-tokens']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['auth-tokens']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthTokensQueryKey>
  >({
    queryKey: getAuthTokensQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['auth-tokens'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthTokens<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['auth-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['auth-tokens']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['auth-tokens']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['auth-tokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthTokensQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthTokens<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['auth-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['auth-tokens']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['auth-tokens']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['auth-tokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthTokensQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAuthTokensMutationKey() {
  return ['auth-tokens', '/auth-tokens', 'POST'] as const
}

export function getPostAuthTokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['auth-tokens']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['auth-tokens']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['auth-tokens']['post']>[0]
      options?: Parameters<(typeof client)['auth-tokens']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['auth-tokens'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthTokens<
  TError = Exclude<Awaited<ReturnType<(typeof client)['auth-tokens']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['auth-tokens']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['auth-tokens']['post']>[0]
          options?: Parameters<(typeof client)['auth-tokens']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthTokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthTokensTokenIdQueryKey(
  params: Parameters<(typeof client)['auth-tokens']>[0],
) {
  return ['auth-tokens', '/auth-tokens/{tokenId}', params] as const
}

export function getAuthTokensTokenIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['auth-tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['auth-tokens']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['auth-tokens']>[0],
  options?: Parameters<ReturnType<(typeof client)['auth-tokens']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['auth-tokens']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthTokensTokenIdQueryKey>
  >({
    queryKey: getAuthTokensTokenIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['auth-tokens'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthTokensTokenId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['auth-tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['auth-tokens']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['auth-tokens']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['auth-tokens']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthTokensTokenIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['auth-tokens']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthTokensTokenIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthTokensTokenId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['auth-tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['auth-tokens']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['auth-tokens']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['auth-tokens']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthTokensTokenIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['auth-tokens']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthTokensTokenIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAuthTokensTokenIdMutationKey() {
  return ['auth-tokens', '/auth-tokens/{tokenId}', 'PUT'] as const
}

export function getPutAuthTokensTokenIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['auth-tokens']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['auth-tokens']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['auth-tokens']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['auth-tokens']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['auth-tokens']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAuthTokensTokenIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['auth-tokens'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAuthTokensTokenId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['auth-tokens']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['auth-tokens']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['auth-tokens']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['auth-tokens']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['auth-tokens']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAuthTokensTokenIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAuthTokensTokenIdMutationKey() {
  return ['auth-tokens', '/auth-tokens/{tokenId}', 'DELETE'] as const
}

export function getDeleteAuthTokensTokenIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['auth-tokens']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['auth-tokens']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['auth-tokens']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['auth-tokens']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['auth-tokens']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthTokensTokenIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['auth-tokens'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthTokensTokenId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['auth-tokens']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['auth-tokens']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['auth-tokens']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['auth-tokens']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['auth-tokens']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAuthTokensTokenIdMutationOptions<TError, TOnMutateResult>(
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

export function getAgentsSubscriptionsQueryKey(
  options?: Parameters<typeof client.agents.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['agents', '/agents/subscriptions', keyArgs] as const
}

export function getAgentsSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.agents.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.agents.subscriptions.get>>['error'], null>,
>(options?: Parameters<typeof client.agents.subscriptions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.agents.subscriptions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAgentsSubscriptionsQueryKey>
  >({
    queryKey: getAgentsSubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.agents.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAgentsSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.agents.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.agents.subscriptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.agents.subscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgentsSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.agents.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAgentsSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAgentsSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.agents.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.agents.subscriptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.agents.subscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgentsSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.agents.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAgentsSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAgentsSubscriptionsMutationKey() {
  return ['agents', '/agents/subscriptions', 'POST'] as const
}

export function getPostAgentsSubscriptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.agents.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.agents.subscriptions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.agents.subscriptions.post>[0]
      options?: Parameters<typeof client.agents.subscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAgentsSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.agents.subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAgentsSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.agents.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.agents.subscriptions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.agents.subscriptions.post>[0]
          options?: Parameters<typeof client.agents.subscriptions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAgentsSubscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAgentsSubscriptionsSubscriptionIdQueryKey(
  params: Parameters<typeof client.agents.subscriptions>[0],
) {
  return ['agents', '/agents/subscriptions/{subscriptionId}', params] as const
}

export function getAgentsSubscriptionsSubscriptionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agents.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agents.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agents.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.agents.subscriptions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.agents.subscriptions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAgentsSubscriptionsSubscriptionIdQueryKey>
  >({
    queryKey: getAgentsSubscriptionsSubscriptionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.agents
        .subscriptions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAgentsSubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agents.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agents.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agents.subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agents.subscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgentsSubscriptionsSubscriptionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agents.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAgentsSubscriptionsSubscriptionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAgentsSubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agents.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agents.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agents.subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agents.subscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgentsSubscriptionsSubscriptionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agents.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAgentsSubscriptionsSubscriptionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAgentsSubscriptionsSubscriptionIdMutationKey() {
  return ['agents', '/agents/subscriptions/{subscriptionId}', 'PUT'] as const
}

export function getPutAgentsSubscriptionsSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agents.subscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.agents.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.agents.subscriptions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.agents.subscriptions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.agents.subscriptions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAgentsSubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.agents.subscriptions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAgentsSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agents.subscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.agents.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agents.subscriptions>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.agents.subscriptions>['put']>[0]
          options?: Parameters<ReturnType<typeof client.agents.subscriptions>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAgentsSubscriptionsSubscriptionIdMutationOptions<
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

export function getDeleteAgentsSubscriptionsSubscriptionIdMutationKey() {
  return ['agents', '/agents/subscriptions/{subscriptionId}', 'DELETE'] as const
}

export function getDeleteAgentsSubscriptionsSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agents.subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.agents.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.agents.subscriptions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.agents.subscriptions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.agents.subscriptions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAgentsSubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.agents.subscriptions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAgentsSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agents.subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.agents.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agents.subscriptions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.agents.subscriptions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.agents.subscriptions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAgentsSubscriptionsSubscriptionIdMutationOptions<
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

export function getAgentsTypesQueryKey(options?: Parameters<typeof client.agents.types.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['agents', '/agents/types', keyArgs] as const
}

export function getAgentsTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.agents.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.agents.types.get>>['error'], null>,
>(options?: Parameters<typeof client.agents.types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.agents.types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAgentsTypesQueryKey>
  >({
    queryKey: getAgentsTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.agents.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAgentsTypes<
  TData = Extract<Awaited<ReturnType<typeof client.agents.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.agents.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.agents.types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAgentsTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.agents.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAgentsTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAgentsTypes<
  TData = Extract<Awaited<ReturnType<typeof client.agents.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.agents.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.agents.types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAgentsTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.agents.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAgentsTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAgentsTypesTypeQueryKey(
  params: Parameters<typeof client.agents.types>[0],
  options?: Parameters<ReturnType<typeof client.agents.types>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['agents', '/agents/types/{type}', params, keyArgs] as const
}

export function getAgentsTypesTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agents.types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agents.types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agents.types>[0],
  options?: Parameters<ReturnType<typeof client.agents.types>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.agents.types>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAgentsTypesTypeQueryKey>
  >({
    queryKey: getAgentsTypesTypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.agents
        .types(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAgentsTypesType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agents.types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agents.types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agents.types>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agents.types>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgentsTypesTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agents.types>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAgentsTypesTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAgentsTypesType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.agents.types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agents.types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agents.types>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.agents.types>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgentsTypesTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agents.types>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAgentsTypesTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAgentsSearchMutationKey() {
  return ['agents', '/agents/search', 'POST'] as const
}

export function getPostAgentsSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.agents.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.agents.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.agents.search.post>[0]
      options?: Parameters<typeof client.agents.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAgentsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.agents.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAgentsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.agents.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.agents.search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.agents.search.post>[0]
          options?: Parameters<typeof client.agents.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAgentsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDbNodesQueryKey() {
  return ['db', '/db/nodes'] as const
}

export function getDbNodesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.db.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.db.nodes.get>>['error'], null>,
>(options?: Parameters<typeof client.db.nodes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.db.nodes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDbNodesQueryKey>
  >({
    queryKey: getDbNodesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.db.nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDbNodes<
  TData = Extract<Awaited<ReturnType<typeof client.db.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.db.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.db.nodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDbNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.db.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDbNodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDbNodes<
  TData = Extract<Awaited<ReturnType<typeof client.db.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.db.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.db.nodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDbNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.db.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDbNodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getModulesQueryKey() {
  return ['modules', '/modules'] as const
}

export function getModulesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.modules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.modules.get>>['error'], null>,
>(options?: Parameters<typeof client.modules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.modules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getModulesQueryKey>
  >({
    queryKey: getModulesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.modules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useModules<
  TData = Extract<Awaited<ReturnType<typeof client.modules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.modules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.modules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getModulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.modules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getModulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseModules<
  TData = Extract<Awaited<ReturnType<typeof client.modules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.modules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.modules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getModulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.modules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getModulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostStatisticsQueryMutationKey() {
  return ['statistics', '/statistics/query', 'POST'] as const
}

export function getPostStatisticsQueryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.statistics.query.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.statistics.query.post>[0]
      options?: Parameters<typeof client.statistics.query.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStatisticsQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.statistics.query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStatisticsQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.statistics.query.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.statistics.query.post>[0]
          options?: Parameters<typeof client.statistics.query.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStatisticsQueryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStatisticsDatabasesQueryKey(
  options?: Parameters<typeof client.statistics.databases.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statistics', '/statistics/databases', keyArgs] as const
}

export function getStatisticsDatabasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.databases.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.databases.get>>['error'], null>,
>(options?: Parameters<typeof client.statistics.databases.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.statistics.databases.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatisticsDatabasesQueryKey>
  >({
    queryKey: getStatisticsDatabasesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.statistics.databases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatisticsDatabases<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.databases.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.databases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.statistics.databases.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsDatabasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statistics.databases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatisticsDatabasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatisticsDatabases<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.databases.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.databases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.statistics.databases.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsDatabasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statistics.databases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatisticsDatabasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatisticsMeasurementsQueryKey(
  options: Parameters<typeof client.statistics.measurements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statistics', '/statistics/measurements', keyArgs] as const
}

export function getStatisticsMeasurementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.measurements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.measurements.get>>['error'], null>,
>(options: Parameters<typeof client.statistics.measurements.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.statistics.measurements.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatisticsMeasurementsQueryKey>
  >({
    queryKey: getStatisticsMeasurementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.statistics.measurements.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatisticsMeasurements<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.measurements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.measurements.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.statistics.measurements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsMeasurementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.statistics.measurements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStatisticsMeasurementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatisticsMeasurements<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.measurements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.measurements.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.statistics.measurements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsMeasurementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.statistics.measurements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStatisticsMeasurementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatisticsMetricsQueryKey(
  options: Parameters<typeof client.statistics.metrics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statistics', '/statistics/metrics', keyArgs] as const
}

export function getStatisticsMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.metrics.get>>['error'], null>,
>(options: Parameters<typeof client.statistics.metrics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.statistics.metrics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatisticsMetricsQueryKey>
  >({
    queryKey: getStatisticsMetricsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.statistics.metrics.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatisticsMetrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.metrics.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.statistics.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.statistics.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStatisticsMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatisticsMetrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.metrics.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.statistics.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.statistics.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStatisticsMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatisticsTagsQueryKey(
  options: Parameters<typeof client.statistics.tags.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statistics', '/statistics/tags', keyArgs] as const
}

export function getStatisticsTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.statistics.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.tags.get>>['error'], null>,
>(options: Parameters<typeof client.statistics.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.statistics.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatisticsTagsQueryKey>
  >({
    queryKey: getStatisticsTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.statistics.tags.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatisticsTags<
  TData = Extract<Awaited<ReturnType<typeof client.statistics.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.tags.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.statistics.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.statistics.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStatisticsTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatisticsTags<
  TData = Extract<Awaited<ReturnType<typeof client.statistics.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.tags.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.statistics.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.statistics.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStatisticsTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLogsLokiLabelsQueryKey(
  options?: Parameters<typeof client.logs.loki.labels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs/loki/labels', keyArgs] as const
}

export function getLogsLokiLabelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.logs.loki.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.loki.labels.get>>['error'], null>,
>(options?: Parameters<typeof client.logs.loki.labels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.logs.loki.labels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogsLokiLabelsQueryKey>
  >({
    queryKey: getLogsLokiLabelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logs.loki.labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLogsLokiLabels<
  TData = Extract<Awaited<ReturnType<typeof client.logs.loki.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.loki.labels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logs.loki.labels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogsLokiLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.loki.labels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLogsLokiLabelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLogsLokiLabels<
  TData = Extract<Awaited<ReturnType<typeof client.logs.loki.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.loki.labels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logs.loki.labels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogsLokiLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.loki.labels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLogsLokiLabelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLogsLokiValuesQueryKey(
  options?: Parameters<typeof client.logs.loki.values.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs/loki/values', keyArgs] as const
}

export function getLogsLokiValuesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.logs.loki.values.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.loki.values.get>>['error'], null>,
>(options?: Parameters<typeof client.logs.loki.values.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.logs.loki.values.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogsLokiValuesQueryKey>
  >({
    queryKey: getLogsLokiValuesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logs.loki.values.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLogsLokiValues<
  TData = Extract<Awaited<ReturnType<typeof client.logs.loki.values.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.loki.values.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logs.loki.values.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogsLokiValuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.loki.values.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLogsLokiValuesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLogsLokiValues<
  TData = Extract<Awaited<ReturnType<typeof client.logs.loki.values.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.loki.values.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logs.loki.values.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogsLokiValuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.loki.values.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLogsLokiValuesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostLogsLokiQueryMutationKey() {
  return ['logs', '/logs/loki/query', 'POST'] as const
}

export function getPostLogsLokiQueryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.logs.loki.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.logs.loki.query.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.logs.loki.query.post>[0]
      options?: Parameters<typeof client.logs.loki.query.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLogsLokiQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.logs.loki.query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLogsLokiQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.logs.loki.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.logs.loki.query.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.logs.loki.query.post>[0]
          options?: Parameters<typeof client.logs.loki.query.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLogsLokiQueryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIntegrationsGrafanaStatusQueryKey() {
  return ['integrations', '/integrations/grafana/status'] as const
}

export function getIntegrationsGrafanaStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.integrations.grafana.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.integrations.grafana.status.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.integrations.grafana.status.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.integrations.grafana.status.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsGrafanaStatusQueryKey>
  >({
    queryKey: getIntegrationsGrafanaStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.integrations.grafana.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIntegrationsGrafanaStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.integrations.grafana.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.integrations.grafana.status.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.integrations.grafana.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsGrafanaStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integrations.grafana.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIntegrationsGrafanaStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIntegrationsGrafanaStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.integrations.grafana.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.integrations.grafana.status.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.integrations.grafana.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsGrafanaStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integrations.grafana.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIntegrationsGrafanaStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIntegrationsGrafanaFoldersQueryKey(
  options?: Parameters<typeof client.integrations.grafana.folders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['integrations', '/integrations/grafana/folders', keyArgs] as const
}

export function getIntegrationsGrafanaFoldersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.integrations.grafana.folders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.integrations.grafana.folders.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.integrations.grafana.folders.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.integrations.grafana.folders.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsGrafanaFoldersQueryKey>
  >({
    queryKey: getIntegrationsGrafanaFoldersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.integrations.grafana.folders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIntegrationsGrafanaFolders<
  TData = Extract<
    Awaited<ReturnType<typeof client.integrations.grafana.folders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.integrations.grafana.folders.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.integrations.grafana.folders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsGrafanaFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integrations.grafana.folders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIntegrationsGrafanaFoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIntegrationsGrafanaFolders<
  TData = Extract<
    Awaited<ReturnType<typeof client.integrations.grafana.folders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.integrations.grafana.folders.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.integrations.grafana.folders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsGrafanaFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integrations.grafana.folders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIntegrationsGrafanaFoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIntegrationsGrafanaDashboardsUidQueryKey(
  params: Parameters<typeof client.integrations.grafana.dashboards>[0],
) {
  return ['integrations', '/integrations/grafana/dashboards/{uid}', params] as const
}

export function getIntegrationsGrafanaDashboardsUidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations.grafana.dashboards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations.grafana.dashboards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations.grafana.dashboards>[0],
  options?: Parameters<ReturnType<typeof client.integrations.grafana.dashboards>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integrations.grafana.dashboards>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsGrafanaDashboardsUidQueryKey>
  >({
    queryKey: getIntegrationsGrafanaDashboardsUidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.integrations.grafana
        .dashboards(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIntegrationsGrafanaDashboardsUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations.grafana.dashboards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations.grafana.dashboards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations.grafana.dashboards>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.integrations.grafana.dashboards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsGrafanaDashboardsUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.integrations.grafana.dashboards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIntegrationsGrafanaDashboardsUidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIntegrationsGrafanaDashboardsUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations.grafana.dashboards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations.grafana.dashboards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations.grafana.dashboards>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.integrations.grafana.dashboards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsGrafanaDashboardsUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.integrations.grafana.dashboards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIntegrationsGrafanaDashboardsUidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStreamHepQueryKey() {
  return ['stream', '/stream/hep'] as const
}

export function getStreamHepQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stream.hep.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stream.hep.get>>['error'], null>,
>(options?: Parameters<typeof client.stream.hep.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stream.hep.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStreamHepQueryKey>
  >({
    queryKey: getStreamHepQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stream.hep.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStreamHep<
  TData = Extract<Awaited<ReturnType<typeof client.stream.hep.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stream.hep.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stream.hep.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStreamHepQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stream.hep.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStreamHepQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStreamHep<
  TData = Extract<Awaited<ReturnType<typeof client.stream.hep.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stream.hep.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stream.hep.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStreamHepQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stream.hep.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStreamHepQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
