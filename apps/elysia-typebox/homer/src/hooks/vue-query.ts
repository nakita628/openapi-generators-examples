import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.sessions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.sessions.post>[0]
            options?: Parameters<typeof client.auth.sessions.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.auth.sessions>[0]>) {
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
      const { data, error } = await client.auth.sessions(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.sessions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getAuthProvidersQueryOptions(
  options?: Parameters<typeof client.auth.providers.get>[0],
) {
  return {
    queryKey: getAuthProvidersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth.providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuthProviders<
  TData = Extract<Awaited<ReturnType<typeof client.auth.providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.auth.providers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.auth.providers.get>>, { error: null }>['data'],
          ReturnType<typeof getAuthProvidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuthProvidersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth.providers.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAuthOauth2ProviderRedirectQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.auth.oauth2>[0]>,
) {
  return ['auth', '/auth/oauth2/{provider}/redirect', toValue(params)] as const
}

export function getAuthOauth2ProviderRedirectQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.auth.oauth2>[0]>,
  options?: Parameters<ReturnType<typeof client.auth.oauth2>['redirect']['get']>[0],
) {
  return {
    queryKey: computed(() => getAuthOauth2ProviderRedirectQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth
        .oauth2(toValue(params))
        .redirect.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.oauth2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.auth.oauth2>['redirect']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.auth.oauth2>['redirect']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuthOauth2ProviderRedirectQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAuthOauth2ProviderRedirectQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth
          .oauth2(toValue(params))
          .redirect.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAuthOauth2ProviderCallbackQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.auth.oauth2>[0]>,
) {
  return ['auth', '/auth/oauth2/{provider}/callback', toValue(params)] as const
}

export function getAuthOauth2ProviderCallbackQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.auth.oauth2>[0]>,
  options?: Parameters<ReturnType<typeof client.auth.oauth2>['callback']['get']>[0],
) {
  return {
    queryKey: computed(() => getAuthOauth2ProviderCallbackQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth
        .oauth2(toValue(params))
        .callback.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.oauth2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.auth.oauth2>['callback']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.auth.oauth2>['callback']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuthOauth2ProviderCallbackQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAuthOauth2ProviderCallbackQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth
          .oauth2(toValue(params))
          .callback.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.auth.oauth2.token.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.auth.oauth2.token.post>[0]
            options?: Parameters<typeof client.auth.oauth2.token.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getUsersQueryOptions(options?: Parameters<typeof client.users.get>[0]) {
  return {
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.post>[0]
            options?: Parameters<typeof client.users.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getUsersUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{userId}', toValue(params)] as const
}

export function getUsersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteUsersUserIdMutationKey() {
  return ['users', '/users/{userId}', 'DELETE'] as const
}

export function getDeleteUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getMeQueryOptions(options?: Parameters<typeof client.me.get>[0]) {
  return {
    queryKey: getMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          ReturnType<typeof getMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMeSettingsQueryKey() {
  return ['me', '/me/settings'] as const
}

export function getMeSettingsQueryOptions(options?: Parameters<typeof client.me.settings.get>[0]) {
  return {
    queryKey: getMeSettingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMeSettings<
  TData = Extract<Awaited<ReturnType<typeof client.me.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.settings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.settings.get>>, { error: null }>['data'],
          ReturnType<typeof getMeSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeSettingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.settings.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.me.settings>[0]>) {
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
      const { data, error } = await client.me.settings(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.me.settings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.me.settings>[0]>) {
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
      const { data, error } = await client.me.settings(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.me.settings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getTransactionsQueryOptions(
  options?: Parameters<typeof client.transactions.get>[0],
) {
  return {
    queryKey: getTransactionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.transactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTransactions<
  TData = Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
          ReturnType<typeof getTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTransactionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.transactions.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getMessagesMessageIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
) {
  return ['messages', '/messages/{messageId}', toValue(params)] as const
}

export function getMessagesMessageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.messages>['get']>[0],
) {
  return {
    queryKey: computed(() => getMessagesMessageIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .messages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMessagesMessageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagesMessageIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMessagesMessageIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .messages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMessagesMessageIdDecodedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
) {
  return ['messages', '/messages/{messageId}/decoded', toValue(params)] as const
}

export function getMessagesMessageIdDecodedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.messages>['decoded']['get']>[0],
) {
  return {
    queryKey: computed(() => getMessagesMessageIdDecodedQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .messages(toValue(params))
        .decoded.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.messages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messages>['decoded']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messages>['decoded']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagesMessageIdDecodedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMessagesMessageIdDecodedQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .messages(toValue(params))
          .decoded.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transactions.qos.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transactions.qos.post>[0]
            options?: Parameters<typeof client.transactions.qos.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.exports.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.exports.post>[0]
            options?: Parameters<typeof client.exports.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getExportsExportIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.exports>[0]>,
) {
  return ['exports', '/exports/{exportId}', toValue(params)] as const
}

export function getExportsExportIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.exports>[0]>,
  options?: Parameters<ReturnType<typeof client.exports>['get']>[0],
) {
  return {
    queryKey: computed(() => getExportsExportIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .exports(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useExportsExportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.exports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.exports>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExportsExportIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.exports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getExportsExportIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .exports(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getExportsExportIdDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.exports>[0]>,
) {
  return ['exports', '/exports/{exportId}/download', toValue(params)] as const
}

export function getExportsExportIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.exports>[0]>,
  options?: Parameters<ReturnType<typeof client.exports>['download']['get']>[0],
) {
  return {
    queryKey: computed(() => getExportsExportIdDownloadQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .exports(toValue(params))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.exports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.exports>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.exports>['download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExportsExportIdDownloadQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getExportsExportIdDownloadQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .exports(toValue(params))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.imports.pcap.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.imports.pcap.post>[0]
            options?: Parameters<typeof client.imports.pcap.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getDashboardsQueryOptions(options?: Parameters<typeof client.dashboards.get>[0]) {
  return {
    queryKey: getDashboardsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dashboards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDashboards<
  TData = Extract<Awaited<ReturnType<typeof client.dashboards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dashboards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dashboards.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dashboards.get>>, { error: null }>['data'],
          ReturnType<typeof getDashboardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dashboards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDashboardsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dashboards.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.dashboards.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.dashboards.post>[0]
            options?: Parameters<typeof client.dashboards.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getDashboardsDashboardIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
) {
  return ['dashboards', '/dashboards/{dashboardId}', toValue(params)] as const
}

export function getDashboardsDashboardIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  options?: Parameters<ReturnType<typeof client.dashboards>['get']>[0],
) {
  return {
    queryKey: computed(() => getDashboardsDashboardIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dashboards(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDashboardsDashboardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDashboardsDashboardIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDashboardsDashboardIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dashboards(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>) {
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
      const { data, error } = await client.dashboards(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDashboardsDashboardId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dashboards>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>) {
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
      const { data, error } = await client.dashboards(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getMappingsQueryOptions(options?: Parameters<typeof client.mappings.get>[0]) {
  return {
    queryKey: getMappingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mappings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMappings<
  TData = Extract<Awaited<ReturnType<typeof client.mappings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mappings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.mappings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.mappings.get>>, { error: null }>['data'],
          ReturnType<typeof getMappingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mappings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMappingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mappings.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.mappings.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.mappings.post>[0]
            options?: Parameters<typeof client.mappings.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getMappingsMappingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.mappings>[0]>,
) {
  return ['mappings', '/mappings/{mappingId}', toValue(params)] as const
}

export function getMappingsMappingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.mappings>[0]>,
  options?: Parameters<ReturnType<typeof client.mappings>['get']>[0],
) {
  return {
    queryKey: computed(() => getMappingsMappingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .mappings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMappingsMappingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mappings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mappings>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mappings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mappings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mappings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMappingsMappingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.mappings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMappingsMappingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .mappings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutMappingsMappingIdMutationKey() {
  return ['mappings', '/mappings/{mappingId}', 'PUT'] as const
}

export function getPutMappingsMappingIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mappings>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.mappings>[0]>) {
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
      const { data, error } = await client.mappings(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMappingsMappingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mappings>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mappings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.mappings>[0]>) {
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
      const { data, error } = await client.mappings(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.mappings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getMappingsFieldsQueryOptions(
  options: Parameters<typeof client.mappings.fields.get>[0],
) {
  return {
    queryKey: getMappingsFieldsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mappings.fields.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMappingsFields<
  TData = Extract<Awaited<ReturnType<typeof client.mappings.fields.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mappings.fields.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.mappings.fields.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.mappings.fields.get>>, { error: null }>['data'],
          ReturnType<typeof getMappingsFieldsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.mappings.fields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMappingsFieldsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mappings.fields.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHepsubsQueryKey(options?: Parameters<typeof client.hepsubs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hepsubs', '/hepsubs', keyArgs] as const
}

export function getHepsubsQueryOptions(options?: Parameters<typeof client.hepsubs.get>[0]) {
  return {
    queryKey: getHepsubsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hepsubs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHepsubs<
  TData = Extract<Awaited<ReturnType<typeof client.hepsubs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hepsubs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.hepsubs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.hepsubs.get>>, { error: null }>['data'],
          ReturnType<typeof getHepsubsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hepsubs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHepsubsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hepsubs.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.hepsubs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.hepsubs.post>[0]
            options?: Parameters<typeof client.hepsubs.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getHepsubsHepsubIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.hepsubs>[0]>,
) {
  return ['hepsubs', '/hepsubs/{hepsubId}', toValue(params)] as const
}

export function getHepsubsHepsubIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.hepsubs>[0]>,
  options?: Parameters<ReturnType<typeof client.hepsubs>['get']>[0],
) {
  return {
    queryKey: computed(() => getHepsubsHepsubIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .hepsubs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHepsubsHepsubId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hepsubs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hepsubs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hepsubs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hepsubs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hepsubs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHepsubsHepsubIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hepsubs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHepsubsHepsubIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .hepsubs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutHepsubsHepsubIdMutationKey() {
  return ['hepsubs', '/hepsubs/{hepsubId}', 'PUT'] as const
}

export function getPutHepsubsHepsubIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hepsubs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.hepsubs>[0]>) {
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
      const { data, error } = await client.hepsubs(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutHepsubsHepsubId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hepsubs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hepsubs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.hepsubs>[0]>) {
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
      const { data, error } = await client.hepsubs(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteHepsubsHepsubId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hepsubs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hepsubs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getAliasesQueryOptions(options?: Parameters<typeof client.aliases.get>[0]) {
  return {
    queryKey: getAliasesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.aliases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAliases<
  TData = Extract<Awaited<ReturnType<typeof client.aliases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.aliases.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.aliases.get>>, { error: null }>['data'],
          ReturnType<typeof getAliasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.aliases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAliasesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.aliases.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.aliases.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.aliases.post>[0]
            options?: Parameters<typeof client.aliases.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.aliases>[0]>) {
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
      const { data, error } = await client.aliases(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAliasesAliasId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.aliases>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.aliases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.aliases>[0]>) {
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
      const { data, error } = await client.aliases(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAliasesAliasId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.aliases>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.aliases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getIpaliasesQueryOptions(options?: Parameters<typeof client.ipaliases.get>[0]) {
  return {
    queryKey: getIpaliasesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ipaliases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIpaliases<
  TData = Extract<Awaited<ReturnType<typeof client.ipaliases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ipaliases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ipaliases.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ipaliases.get>>, { error: null }>['data'],
          ReturnType<typeof getIpaliasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ipaliases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIpaliasesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ipaliases.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ipaliases.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ipaliases.post>[0]
            options?: Parameters<typeof client.ipaliases.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ipaliases>[0]>) {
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
      const { data, error } = await client.ipaliases(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIpaliasesAliasId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipaliases>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ipaliases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ipaliases>[0]>) {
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
      const { data, error } = await client.ipaliases(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ipaliases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getAdvancedQueryOptions(options?: Parameters<typeof client.advanced.get>[0]) {
  return {
    queryKey: getAdvancedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.advanced.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdvanced<
  TData = Extract<Awaited<ReturnType<typeof client.advanced.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.advanced.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.advanced.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.advanced.get>>, { error: null }>['data'],
          ReturnType<typeof getAdvancedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.advanced.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdvancedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.advanced.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.advanced.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.advanced.post>[0]
            options?: Parameters<typeof client.advanced.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getAdvancedGuidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.advanced>[0]>,
) {
  return ['advanced', '/advanced/{guid}', toValue(params)] as const
}

export function getAdvancedGuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.advanced>[0]>,
  options?: Parameters<ReturnType<typeof client.advanced>['get']>[0],
) {
  return {
    queryKey: computed(() => getAdvancedGuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .advanced(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAdvancedGuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.advanced>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.advanced>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdvancedGuidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.advanced>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAdvancedGuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .advanced(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAdvancedGuidMutationKey() {
  return ['advanced', '/advanced/{guid}', 'PUT'] as const
}

export function getPutAdvancedGuidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.advanced>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.advanced>[0]>) {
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
      const { data, error } = await client.advanced(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdvancedGuid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.advanced>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.advanced>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.advanced>[0]>) {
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
      const { data, error } = await client.advanced(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.advanced>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getScriptsQueryOptions(options?: Parameters<typeof client.scripts.get>[0]) {
  return {
    queryKey: getScriptsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.scripts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useScripts<
  TData = Extract<Awaited<ReturnType<typeof client.scripts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.scripts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.scripts.get>>, { error: null }>['data'],
          ReturnType<typeof getScriptsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scripts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getScriptsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.scripts.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.scripts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.scripts.post>[0]
            options?: Parameters<typeof client.scripts.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getScriptsScriptIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.scripts>[0]>,
) {
  return ['scripts', '/scripts/{scriptId}', toValue(params)] as const
}

export function getScriptsScriptIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.scripts>[0]>,
  options?: Parameters<ReturnType<typeof client.scripts>['get']>[0],
) {
  return {
    queryKey: computed(() => getScriptsScriptIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .scripts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useScriptsScriptId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.scripts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scripts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getScriptsScriptIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scripts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getScriptsScriptIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .scripts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutScriptsScriptIdMutationKey() {
  return ['scripts', '/scripts/{scriptId}', 'PUT'] as const
}

export function getPutScriptsScriptIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scripts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.scripts>[0]>) {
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
      const { data, error } = await client.scripts(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutScriptsScriptId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scripts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.scripts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.scripts>[0]>) {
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
      const { data, error } = await client.scripts(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteScriptsScriptId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scripts>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.scripts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getOpenapiJsonQueryOptions(
  options?: Parameters<(typeof client)['openapi.json']['get']>[0],
) {
  return {
    queryKey: getOpenapiJsonQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['openapi.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOpenapiJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['openapi.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOpenapiJsonQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['openapi.json'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAuthTokensQueryKey(
  options?: Parameters<(typeof client)['auth-tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth-tokens', '/auth-tokens', keyArgs] as const
}

export function getAuthTokensQueryOptions(
  options?: Parameters<(typeof client)['auth-tokens']['get']>[0],
) {
  return {
    queryKey: getAuthTokensQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['auth-tokens'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['auth-tokens']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['auth-tokens']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuthTokensQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['auth-tokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuthTokensQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['auth-tokens'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['auth-tokens']>[0]>,
) {
  return ['auth-tokens', '/auth-tokens/{tokenId}', toValue(params)] as const
}

export function getAuthTokensTokenIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['auth-tokens']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['auth-tokens']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAuthTokensTokenIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['auth-tokens'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['auth-tokens']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['auth-tokens']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['auth-tokens']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuthTokensTokenIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['auth-tokens']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAuthTokensTokenIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['auth-tokens'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['auth-tokens']>[0]>) {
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
      const { data, error } = await client['auth-tokens'](toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['auth-tokens']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['auth-tokens']>[0]>) {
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
      const { data, error } = await client['auth-tokens'](toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['auth-tokens']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getAgentsSubscriptionsQueryOptions(
  options?: Parameters<typeof client.agents.subscriptions.get>[0],
) {
  return {
    queryKey: getAgentsSubscriptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.agents.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.agents.subscriptions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.agents.subscriptions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAgentsSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.agents.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAgentsSubscriptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.agents.subscriptions.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.agents.subscriptions>[0]>,
) {
  return ['agents', '/agents/subscriptions/{subscriptionId}', toValue(params)] as const
}

export function getAgentsSubscriptionsSubscriptionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.agents.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.agents.subscriptions>['get']>[0],
) {
  return {
    queryKey: computed(() => getAgentsSubscriptionsSubscriptionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.agents
        .subscriptions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.agents.subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agents.subscriptions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agents.subscriptions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAgentsSubscriptionsSubscriptionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAgentsSubscriptionsSubscriptionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.agents
          .subscriptions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.agents.subscriptions>[0]>) {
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
      const { data, error } = await client.agents.subscriptions(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.agents.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.agents.subscriptions>[0]>) {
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
      const { data, error } = await client.agents
        .subscriptions(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.agents.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getAgentsTypesQueryOptions(
  options?: Parameters<typeof client.agents.types.get>[0],
) {
  return {
    queryKey: getAgentsTypesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.agents.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAgentsTypes<
  TData = Extract<Awaited<ReturnType<typeof client.agents.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.agents.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.agents.types.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.agents.types.get>>, { error: null }>['data'],
          ReturnType<typeof getAgentsTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.agents.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAgentsTypesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.agents.types.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAgentsTypesTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.agents.types>[0]>,
  options?: Parameters<ReturnType<typeof client.agents.types>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['agents', '/agents/types/{type}', toValue(params), keyArgs] as const
}

export function getAgentsTypesTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.agents.types>[0]>,
  options?: Parameters<ReturnType<typeof client.agents.types>['get']>[0],
) {
  return {
    queryKey: computed(() => getAgentsTypesTypeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.agents
        .types(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.agents.types>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agents.types>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.agents.types>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAgentsTypesTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.agents.types>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAgentsTypesTypeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.agents
          .types(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.agents.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.agents.search.post>[0]
            options?: Parameters<typeof client.agents.search.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getDbNodesQueryOptions(options?: Parameters<typeof client.db.nodes.get>[0]) {
  return {
    queryKey: getDbNodesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.db.nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDbNodes<
  TData = Extract<Awaited<ReturnType<typeof client.db.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.db.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.db.nodes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.db.nodes.get>>, { error: null }>['data'],
          ReturnType<typeof getDbNodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.db.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDbNodesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.db.nodes.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getModulesQueryKey() {
  return ['modules', '/modules'] as const
}

export function getModulesQueryOptions(options?: Parameters<typeof client.modules.get>[0]) {
  return {
    queryKey: getModulesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.modules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useModules<
  TData = Extract<Awaited<ReturnType<typeof client.modules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.modules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.modules.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.modules.get>>, { error: null }>['data'],
          ReturnType<typeof getModulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.modules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getModulesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.modules.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.statistics.query.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.statistics.query.post>[0]
            options?: Parameters<typeof client.statistics.query.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getStatisticsDatabasesQueryOptions(
  options?: Parameters<typeof client.statistics.databases.get>[0],
) {
  return {
    queryKey: getStatisticsDatabasesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.statistics.databases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.statistics.databases.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.statistics.databases.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatisticsDatabasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statistics.databases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatisticsDatabasesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.statistics.databases.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatisticsMeasurementsQueryKey(
  options: Parameters<typeof client.statistics.measurements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statistics', '/statistics/measurements', keyArgs] as const
}

export function getStatisticsMeasurementsQueryOptions(
  options: Parameters<typeof client.statistics.measurements.get>[0],
) {
  return {
    queryKey: getStatisticsMeasurementsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.statistics.measurements.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.statistics.measurements.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.statistics.measurements.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatisticsMeasurementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.statistics.measurements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatisticsMeasurementsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.statistics.measurements.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatisticsMetricsQueryKey(
  options: Parameters<typeof client.statistics.metrics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statistics', '/statistics/metrics', keyArgs] as const
}

export function getStatisticsMetricsQueryOptions(
  options: Parameters<typeof client.statistics.metrics.get>[0],
) {
  return {
    queryKey: getStatisticsMetricsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.statistics.metrics.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.statistics.metrics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.statistics.metrics.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatisticsMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.statistics.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatisticsMetricsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.statistics.metrics.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatisticsTagsQueryKey(
  options: Parameters<typeof client.statistics.tags.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statistics', '/statistics/tags', keyArgs] as const
}

export function getStatisticsTagsQueryOptions(
  options: Parameters<typeof client.statistics.tags.get>[0],
) {
  return {
    queryKey: getStatisticsTagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.statistics.tags.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatisticsTags<
  TData = Extract<Awaited<ReturnType<typeof client.statistics.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.tags.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.statistics.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.statistics.tags.get>>, { error: null }>['data'],
          ReturnType<typeof getStatisticsTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.statistics.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatisticsTagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.statistics.tags.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLogsLokiLabelsQueryKey(
  options?: Parameters<typeof client.logs.loki.labels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs/loki/labels', keyArgs] as const
}

export function getLogsLokiLabelsQueryOptions(
  options?: Parameters<typeof client.logs.loki.labels.get>[0],
) {
  return {
    queryKey: getLogsLokiLabelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.logs.loki.labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLogsLokiLabels<
  TData = Extract<Awaited<ReturnType<typeof client.logs.loki.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.loki.labels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.logs.loki.labels.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.logs.loki.labels.get>>, { error: null }>['data'],
          ReturnType<typeof getLogsLokiLabelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.loki.labels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLogsLokiLabelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.logs.loki.labels.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLogsLokiValuesQueryKey(
  options?: Parameters<typeof client.logs.loki.values.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs/loki/values', keyArgs] as const
}

export function getLogsLokiValuesQueryOptions(
  options?: Parameters<typeof client.logs.loki.values.get>[0],
) {
  return {
    queryKey: getLogsLokiValuesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.logs.loki.values.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLogsLokiValues<
  TData = Extract<Awaited<ReturnType<typeof client.logs.loki.values.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logs.loki.values.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.logs.loki.values.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.logs.loki.values.get>>, { error: null }>['data'],
          ReturnType<typeof getLogsLokiValuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logs.loki.values.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLogsLokiValuesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.logs.loki.values.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.logs.loki.query.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.logs.loki.query.post>[0]
            options?: Parameters<typeof client.logs.loki.query.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getIntegrationsGrafanaStatusQueryOptions(
  options?: Parameters<typeof client.integrations.grafana.status.get>[0],
) {
  return {
    queryKey: getIntegrationsGrafanaStatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.integrations.grafana.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.integrations.grafana.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.integrations.grafana.status.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIntegrationsGrafanaStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integrations.grafana.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIntegrationsGrafanaStatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.integrations.grafana.status.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIntegrationsGrafanaFoldersQueryKey(
  options?: Parameters<typeof client.integrations.grafana.folders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['integrations', '/integrations/grafana/folders', keyArgs] as const
}

export function getIntegrationsGrafanaFoldersQueryOptions(
  options?: Parameters<typeof client.integrations.grafana.folders.get>[0],
) {
  return {
    queryKey: getIntegrationsGrafanaFoldersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.integrations.grafana.folders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.integrations.grafana.folders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.integrations.grafana.folders.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIntegrationsGrafanaFoldersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integrations.grafana.folders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIntegrationsGrafanaFoldersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.integrations.grafana.folders.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIntegrationsGrafanaDashboardsUidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.integrations.grafana.dashboards>[0]>,
) {
  return ['integrations', '/integrations/grafana/dashboards/{uid}', toValue(params)] as const
}

export function getIntegrationsGrafanaDashboardsUidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.integrations.grafana.dashboards>[0]>,
  options?: Parameters<ReturnType<typeof client.integrations.grafana.dashboards>['get']>[0],
) {
  return {
    queryKey: computed(() => getIntegrationsGrafanaDashboardsUidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.integrations.grafana
        .dashboards(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.integrations.grafana.dashboards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.integrations.grafana.dashboards>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.integrations.grafana.dashboards>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIntegrationsGrafanaDashboardsUidQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getIntegrationsGrafanaDashboardsUidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.integrations.grafana
          .dashboards(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStreamHepQueryKey() {
  return ['stream', '/stream/hep'] as const
}

export function getStreamHepQueryOptions(options?: Parameters<typeof client.stream.hep.get>[0]) {
  return {
    queryKey: getStreamHepQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stream.hep.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStreamHep<
  TData = Extract<Awaited<ReturnType<typeof client.stream.hep.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stream.hep.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stream.hep.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stream.hep.get>>, { error: null }>['data'],
          ReturnType<typeof getStreamHepQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stream.hep.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStreamHepQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stream.hep.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
