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

export function getAboutKey() {
  return ['about'] as const
}

export function getAuthKey() {
  return ['auth'] as const
}

export function getConnectionsKey() {
  return ['connections'] as const
}

export function getDataRetentionSettingsKey() {
  return ['data_retention_settings'] as const
}

export function getDocumentsKey() {
  return ['documents'] as const
}

export function getFormatsKey() {
  return ['formats'] as const
}

export function getInboxesKey() {
  return ['inboxes'] as const
}

export function getIntegrationsKey() {
  return ['integrations'] as const
}

export function getPredictorSettingsKey() {
  return ['predictor_settings'] as const
}

export function getProjectsKey() {
  return ['projects'] as const
}

export function getReportsKey() {
  return ['reports'] as const
}

export function getRolesKey() {
  return ['roles'] as const
}

export function getRuleConfigKey() {
  return ['rule_config'] as const
}

export function getSamplingSettingsKey() {
  return ['sampling_settings'] as const
}

export function getSettingsKey() {
  return ['settings'] as const
}

export function getSsoKey() {
  return ['sso'] as const
}

export function getStatsKey() {
  return ['stats'] as const
}

export function getStyleKey() {
  return ['style'] as const
}

export function getTenantKey() {
  return ['tenant'] as const
}

export function getThresholdSettingsKey() {
  return ['threshold_settings'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getAboutReleaseNotesQueryKey() {
  return ['about', '/about/release_notes'] as const
}

export function getAboutReleaseNotesQueryOptions(
  options?: Parameters<typeof client.about.release_notes.get>[0],
) {
  return {
    queryKey: getAboutReleaseNotesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.about.release_notes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAboutReleaseNotes<
  TData = Extract<
    Awaited<ReturnType<typeof client.about.release_notes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.about.release_notes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.about.release_notes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.about.release_notes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAboutReleaseNotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.about.release_notes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAboutReleaseNotesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.about.release_notes.get({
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

export function getAboutVersionQueryKey() {
  return ['about', '/about/version'] as const
}

export function getAboutVersionQueryOptions(
  options?: Parameters<typeof client.about.version.get>[0],
) {
  return {
    queryKey: getAboutVersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.about.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAboutVersion<
  TData = Extract<Awaited<ReturnType<typeof client.about.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.about.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.about.version.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.about.version.get>>, { error: null }>['data'],
          ReturnType<typeof getAboutVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.about.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAboutVersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.about.version.get({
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

export function getPostAuthMutationKey() {
  return ['auth', '/auth', 'POST'] as const
}

export function getPostAuthMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.post>[0]
      options?: Parameters<typeof client.auth.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuth<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.post>[0]
            options?: Parameters<typeof client.auth.post>[1]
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
  const mutationDefaults = getPostAuthMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthApiKeyQueryKey() {
  return ['auth', '/auth/api-key'] as const
}

export function getAuthApiKeyQueryOptions(
  options?: Parameters<(typeof client.auth)['api-key']['get']>[0],
) {
  return {
    queryKey: getAuthApiKeyQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth['api-key'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuthApiKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client.auth)['api-key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.auth)['api-key']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.auth)['api-key']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.auth)['api-key']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuthApiKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.auth)['api-key']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuthApiKeyQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth['api-key'].get({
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

export function getPostAuthApiKeyMutationKey() {
  return ['auth', '/auth/api-key', 'POST'] as const
}

export function getPostAuthApiKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.auth)['api-key']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client.auth)['api-key']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client.auth)['api-key']['post']>[0]
      options?: Parameters<(typeof client.auth)['api-key']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthApiKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth['api-key'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthApiKey<
  TError = Exclude<Awaited<ReturnType<(typeof client.auth)['api-key']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.auth)['api-key']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.auth)['api-key']['post']>[0]
            options?: Parameters<(typeof client.auth)['api-key']['post']>[1]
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
  const mutationDefaults = getPostAuthApiKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthApiKeyInboxInboxIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.auth)['api-key']['inbox']>[0]>,
) {
  return ['auth', '/auth/api-key/inbox/{inbox_id}', toValue(params)] as const
}

export function getAuthApiKeyInboxInboxIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.auth)['api-key']['inbox']>[0]>,
  options?: Parameters<ReturnType<(typeof client.auth)['api-key']['inbox']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAuthApiKeyInboxInboxIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth['api-key']
        .inbox(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAuthApiKeyInboxInboxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']['inbox']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']['inbox']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.auth)['api-key']['inbox']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']['inbox']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']['inbox']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuthApiKeyInboxInboxIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.auth)['api-key']['inbox']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAuthApiKeyInboxInboxIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth['api-key']
          .inbox(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAuthApiKeyInboxInboxIdMutationKey() {
  return ['auth', '/auth/api-key/inbox/{inbox_id}', 'POST'] as const
}

export function getPostAuthApiKeyInboxInboxIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']['inbox']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.auth)['api-key']['inbox']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']['inbox']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.auth)['api-key']['inbox']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.auth)['api-key']['inbox']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthApiKeyInboxInboxIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth['api-key']
        .inbox(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthApiKeyInboxInboxId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']['inbox']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.auth)['api-key']['inbox']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']['inbox']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.auth)['api-key']['inbox']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.auth)['api-key']['inbox']>['post']>[1]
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
  const mutationDefaults = getPostAuthApiKeyInboxInboxIdMutationOptions<TError, TOnMutateResult>(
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

export function getAuthApiKeyKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.auth)['api-key']>[0]>,
) {
  return ['auth', '/auth/api-key/{key}', toValue(params)] as const
}

export function getAuthApiKeyKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.auth)['api-key']>[0]>,
  options?: Parameters<ReturnType<(typeof client.auth)['api-key']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAuthApiKeyKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth['api-key'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuthApiKeyKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.auth)['api-key']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuthApiKeyKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.auth)['api-key']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAuthApiKeyKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth['api-key'](toValue(params)).get({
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

export function getDeleteAuthApiKeyKeyMutationKey() {
  return ['auth', '/auth/api-key/{key}', 'DELETE'] as const
}

export function getDeleteAuthApiKeyKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.auth)['api-key']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.auth)['api-key']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.auth)['api-key']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthApiKeyKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth['api-key'](toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthApiKeyKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.auth)['api-key']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.auth)['api-key']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.auth)['api-key']>['delete']>[1]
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
  const mutationDefaults = getDeleteAuthApiKeyKeyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAuthApiKeyKeyMutationKey() {
  return ['auth', '/auth/api-key/{key}', 'PATCH'] as const
}

export function getPatchAuthApiKeyKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.auth)['api-key']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.auth)['api-key']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.auth)['api-key']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAuthApiKeyKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth['api-key'](toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAuthApiKeyKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.auth)['api-key']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.auth)['api-key']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.auth)['api-key']>['patch']>[1]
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
  const mutationDefaults = getPatchAuthApiKeyKeyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthEphemeralMutationKey() {
  return ['auth', '/auth/ephemeral', 'POST'] as const
}

export function getPostAuthEphemeralMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.ephemeral.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.ephemeral.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.ephemeral.post>[0]
      options?: Parameters<typeof client.auth.ephemeral.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthEphemeralMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.ephemeral.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthEphemeral<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.ephemeral.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.ephemeral.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.auth.ephemeral.post>[0]
            options?: Parameters<typeof client.auth.ephemeral.post>[1]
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
  const mutationDefaults = getPostAuthEphemeralMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthGetJWTMutationKey() {
  return ['auth', '/auth/get_JWT', 'POST'] as const
}

export function getPostAuthGetJWTMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.get_JWT.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.get_JWT.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.get_JWT.post>[0]
      options?: Parameters<typeof client.auth.get_JWT.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthGetJWTMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.get_JWT.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthGetJWT<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.get_JWT.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.get_JWT.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.get_JWT.post>[0]
            options?: Parameters<typeof client.auth.get_JWT.post>[1]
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
  const mutationDefaults = getPostAuthGetJWTMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthResetPasswordMutationKey() {
  return ['auth', '/auth/reset_password', 'POST'] as const
}

export function getPostAuthResetPasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.reset_password.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.reset_password.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.reset_password.post>[0]
      options?: Parameters<typeof client.auth.reset_password.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthResetPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.reset_password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthResetPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.reset_password.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.auth.reset_password.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.auth.reset_password.post>[0]
            options?: Parameters<typeof client.auth.reset_password.post>[1]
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
  const mutationDefaults = getPostAuthResetPasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthTokenMutationKey() {
  return ['auth', '/auth/token', 'POST'] as const
}

export function getPostAuthTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.token.post>[0]
      options?: Parameters<typeof client.auth.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.token.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.token.post>[0]
            options?: Parameters<typeof client.auth.token.post>[1]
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
  const mutationDefaults = getPostAuthTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConnectionsQueryKey() {
  return ['connections', '/connections'] as const
}

export function getConnectionsQueryOptions(options?: Parameters<typeof client.connections.get>[0]) {
  return {
    queryKey: getConnectionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.connections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConnections<
  TData = Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
          ReturnType<typeof getConnectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConnectionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.connections.get({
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

export function getPostConnectionsMutationKey() {
  return ['connections', '/connections', 'POST'] as const
}

export function getPostConnectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.connections.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.connections.post>[0]
      options?: Parameters<typeof client.connections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.connections.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.connections.post>[0]
            options?: Parameters<typeof client.connections.post>[1]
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
  const mutationDefaults = getPostConnectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConnectionsConnectionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>,
) {
  return ['connections', '/connections/{connection_id}', toValue(params)] as const
}

export function getConnectionsConnectionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>,
  options?: Parameters<ReturnType<typeof client.connections>['get']>[0],
) {
  return {
    queryKey: computed(() => getConnectionsConnectionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .connections(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useConnectionsConnectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConnectionsConnectionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getConnectionsConnectionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .connections(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteConnectionsConnectionIdMutationKey() {
  return ['connections', '/connections/{connection_id}', 'DELETE'] as const
}

export function getDeleteConnectionsConnectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.connections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.connections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConnectionsConnectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConnectionsConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.connections>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.connections>['delete']>[1]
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
  const mutationDefaults = getDeleteConnectionsConnectionIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchConnectionsConnectionIdMutationKey() {
  return ['connections', '/connections/{connection_id}', 'PATCH'] as const
}

export function getPatchConnectionsConnectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.connections>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.connections>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchConnectionsConnectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchConnectionsConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.connections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.connections>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.connections>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.connections>['patch']>[1]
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
  const mutationDefaults = getPatchConnectionsConnectionIdMutationOptions<TError, TOnMutateResult>(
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

export function getDataRetentionSettingsQueryKey() {
  return ['data_retention_settings', '/data_retention_settings'] as const
}

export function getDataRetentionSettingsQueryOptions(
  options?: Parameters<typeof client.data_retention_settings.get>[0],
) {
  return {
    queryKey: getDataRetentionSettingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data_retention_settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataRetentionSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.data_retention_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data_retention_settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.data_retention_settings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.data_retention_settings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataRetentionSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.data_retention_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataRetentionSettingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data_retention_settings.get({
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

export function getDataRetentionSettingsLevelIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.data_retention_settings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data_retention_settings>>[0]>,
) {
  return [
    'data_retention_settings',
    '/data_retention_settings/{level}/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getDataRetentionSettingsLevelIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.data_retention_settings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data_retention_settings>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.data_retention_settings>>['get']>[0],
) {
  return {
    queryKey: computed(() => getDataRetentionSettingsLevelIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .data_retention_settings(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDataRetentionSettingsLevelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.data_retention_settings>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.data_retention_settings>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.data_retention_settings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data_retention_settings>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.data_retention_settings>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.data_retention_settings>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDataRetentionSettingsLevelIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.data_retention_settings>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDataRetentionSettingsLevelIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .data_retention_settings(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteDataRetentionSettingsLevelIdMutationKey() {
  return ['data_retention_settings', '/data_retention_settings/{level}/{id}', 'DELETE'] as const
}

export function getDeleteDataRetentionSettingsLevelIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.data_retention_settings>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.data_retention_settings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data_retention_settings>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.data_retention_settings>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.data_retention_settings>>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.data_retention_settings>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDataRetentionSettingsLevelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .data_retention_settings(toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDataRetentionSettingsLevelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.data_retention_settings>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.data_retention_settings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data_retention_settings>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.data_retention_settings>>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.data_retention_settings>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.data_retention_settings>>['delete']
            >[1]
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
  const mutationDefaults = getDeleteDataRetentionSettingsLevelIdMutationOptions<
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

export function getPatchDataRetentionSettingsLevelIdMutationKey() {
  return ['data_retention_settings', '/data_retention_settings/{level}/{id}', 'PATCH'] as const
}

export function getPatchDataRetentionSettingsLevelIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.data_retention_settings>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.data_retention_settings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data_retention_settings>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.data_retention_settings>>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.data_retention_settings>>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.data_retention_settings>>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDataRetentionSettingsLevelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .data_retention_settings(toValue(params))(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDataRetentionSettingsLevelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.data_retention_settings>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.data_retention_settings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.data_retention_settings>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.data_retention_settings>>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.data_retention_settings>>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.data_retention_settings>>['patch']
            >[1]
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
  const mutationDefaults = getPatchDataRetentionSettingsLevelIdMutationOptions<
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

export function getPostDocumentsIndexMutationKey() {
  return ['documents', '/documents/', 'POST'] as const
}

export function getPostDocumentsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.documents.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.documents.post>[0]
      options?: Parameters<typeof client.documents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocumentsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.documents.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.documents.post>[0]
            options?: Parameters<typeof client.documents.post>[1]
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
  const mutationDefaults = getPostDocumentsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDocumentsCustomOutputMutationKey() {
  return ['documents', '/documents/custom_output', 'POST'] as const
}

export function getPostDocumentsCustomOutputMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.custom_output.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.documents.custom_output.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.documents.custom_output.post>[0]
      options?: Parameters<typeof client.documents.custom_output.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsCustomOutputMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents.custom_output.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocumentsCustomOutput<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.custom_output.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.documents.custom_output.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.documents.custom_output.post>[0]
            options?: Parameters<typeof client.documents.custom_output.post>[1]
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
  const mutationDefaults = getPostDocumentsCustomOutputMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDocumentsEnrichMutationKey() {
  return ['documents', '/documents/enrich', 'POST'] as const
}

export function getPostDocumentsEnrichMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.enrich.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.documents.enrich.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.documents.enrich.post>[0]
      options?: Parameters<typeof client.documents.enrich.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsEnrichMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents.enrich.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocumentsEnrich<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.enrich.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.documents.enrich.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.documents.enrich.post>[0]
            options?: Parameters<typeof client.documents.enrich.post>[1]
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
  const mutationDefaults = getPostDocumentsEnrichMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDocumentsFileQueryDataTypeMutationKey() {
  return ['documents', '/documents/file_query/{data_type}', 'POST'] as const
}

export function getPostDocumentsFileQueryDataTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents.file_query>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.documents.file_query>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents.file_query>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.documents.file_query>['post']>[0]
      options?: Parameters<ReturnType<typeof client.documents.file_query>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsFileQueryDataTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents.file_query(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocumentsFileQueryDataType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents.file_query>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents.file_query>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents.file_query>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.documents.file_query>['post']>[0]
            options?: Parameters<ReturnType<typeof client.documents.file_query>['post']>[1]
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
  const mutationDefaults = getPostDocumentsFileQueryDataTypeMutationOptions<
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

export function getPostDocumentsQueryQueryTypeMutationKey() {
  return ['documents', '/documents/query/{query_type}', 'POST'] as const
}

export function getPostDocumentsQueryQueryTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents.query>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.documents.query>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents.query>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.documents.query>['post']>[0]
      options?: Parameters<ReturnType<typeof client.documents.query>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsQueryQueryTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents.query(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocumentsQueryQueryType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents.query>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents.query>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents.query>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.documents.query>['post']>[0]
            options?: Parameters<ReturnType<typeof client.documents.query>['post']>[1]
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
  const mutationDefaults = getPostDocumentsQueryQueryTypeMutationOptions<TError, TOnMutateResult>(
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

export function getDocumentsDocumentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
) {
  return ['documents', '/documents/{document_id}', toValue(params)] as const
}

export function getDocumentsDocumentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.documents>['get']>[0],
) {
  return {
    queryKey: computed(() => getDocumentsDocumentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .documents(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocumentsDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentsDocumentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDocumentsDocumentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .documents(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteDocumentsDocumentIdMutationKey() {
  return ['documents', '/documents/{document_id}', 'DELETE'] as const
}

export function getDeleteDocumentsDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>) {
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
      const { data, error } = await client.documents(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getPostDocumentsDocumentIdCompareVersionsMutationKey() {
  return ['documents', '/documents/{document_id}/compare_versions', 'POST'] as const
}

export function getPostDocumentsDocumentIdCompareVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['compare_versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['compare_versions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.documents>['compare_versions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.documents>['compare_versions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsDocumentIdCompareVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .documents(toValue(params))
        .compare_versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocumentsDocumentIdCompareVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['compare_versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['compare_versions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.documents>['compare_versions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.documents>['compare_versions']['post']>[1]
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
  const mutationDefaults = getPostDocumentsDocumentIdCompareVersionsMutationOptions<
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

export function getDocumentsDocumentIdCustomOutputQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
) {
  return ['documents', '/documents/{document_id}/custom_output', toValue(params)] as const
}

export function getDocumentsDocumentIdCustomOutputQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.documents>['custom_output']['get']>[0],
) {
  return {
    queryKey: computed(() => getDocumentsDocumentIdCustomOutputQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .documents(toValue(params))
        .custom_output.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocumentsDocumentIdCustomOutput<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['custom_output']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['custom_output']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['custom_output']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['custom_output']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentsDocumentIdCustomOutputQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['custom_output']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDocumentsDocumentIdCustomOutputQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .documents(toValue(params))
          .custom_output.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostDocumentsDocumentIdFeedbackMutationKey() {
  return ['documents', '/documents/{document_id}/feedback', 'POST'] as const
}

export function getPostDocumentsDocumentIdFeedbackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['feedback']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['feedback']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.documents>['feedback']['post']>[0]
      options?: Parameters<ReturnType<typeof client.documents>['feedback']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsDocumentIdFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents(toValue(params)).feedback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocumentsDocumentIdFeedback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['feedback']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['feedback']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.documents>['feedback']['post']>[0]
            options?: Parameters<ReturnType<typeof client.documents>['feedback']['post']>[1]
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
  const mutationDefaults = getPostDocumentsDocumentIdFeedbackMutationOptions<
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

export function getDocumentsDocumentIdLastVersionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.documents>['last_version']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['documents', '/documents/{document_id}/last_version', toValue(params), keyArgs] as const
}

export function getDocumentsDocumentIdLastVersionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.documents>['last_version']['get']>[0],
) {
  return {
    queryKey: computed(() => getDocumentsDocumentIdLastVersionQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .documents(toValue(params))
        .last_version.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocumentsDocumentIdLastVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['last_version']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['last_version']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['last_version']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['last_version']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentsDocumentIdLastVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['last_version']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDocumentsDocumentIdLastVersionQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .documents(toValue(params))
          .last_version.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDocumentsDocumentIdOriginalFileQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
) {
  return ['documents', '/documents/{document_id}/original_file', toValue(params)] as const
}

export function getDocumentsDocumentIdOriginalFileQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.documents>['original_file']['get']>[0],
) {
  return {
    queryKey: computed(() => getDocumentsDocumentIdOriginalFileQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .documents(toValue(params))
        .original_file.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocumentsDocumentIdOriginalFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['original_file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['original_file']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['original_file']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['original_file']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentsDocumentIdOriginalFileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['original_file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDocumentsDocumentIdOriginalFileQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .documents(toValue(params))
          .original_file.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDocumentsDocumentIdPagePageRangeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.documents>['page']>[0]>,
) {
  return [
    'documents',
    '/documents/{document_id}/page/{page_range}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getDocumentsDocumentIdPagePageRangeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.documents>['page']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.documents>['page']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDocumentsDocumentIdPagePageRangeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .documents(toValue(params))
        .page(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocumentsDocumentIdPagePageRange<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.documents>['page']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.documents>['page']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.documents>['page']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.documents>['page']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.documents>['page']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentsDocumentIdPagePageRangeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.documents>['page']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDocumentsDocumentIdPagePageRangeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .documents(toValue(params))
          .page(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDocumentsDocumentIdPageThumbnailPageRangeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.documents>['page_thumbnail']>[0]>,
) {
  return [
    'documents',
    '/documents/{document_id}/page_thumbnail/{page_range}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getDocumentsDocumentIdPageThumbnailPageRangeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.documents>['page_thumbnail']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.documents>['page_thumbnail']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDocumentsDocumentIdPageThumbnailPageRangeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .documents(toValue(params))
        .page_thumbnail(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocumentsDocumentIdPageThumbnailPageRange<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.documents>['page_thumbnail']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.documents>['page_thumbnail']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.documents>['page_thumbnail']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.documents>['page_thumbnail']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.documents>['page_thumbnail']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentsDocumentIdPageThumbnailPageRangeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.documents>['page_thumbnail']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDocumentsDocumentIdPageThumbnailPageRangeQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .documents(toValue(params))
          .page_thumbnail(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostDocumentsDocumentIdProcessTableAnnotationMutationKey() {
  return ['documents', '/documents/{document_id}/process_table_annotation', 'POST'] as const
}

export function getPostDocumentsDocumentIdProcessTableAnnotationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.documents>['process_table_annotation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['process_table_annotation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.documents>['process_table_annotation']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.documents>['process_table_annotation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsDocumentIdProcessTableAnnotationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .documents(toValue(params))
        .process_table_annotation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocumentsDocumentIdProcessTableAnnotation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.documents>['process_table_annotation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.documents>['process_table_annotation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.documents>['process_table_annotation']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.documents>['process_table_annotation']['post']
            >[1]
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
  const mutationDefaults = getPostDocumentsDocumentIdProcessTableAnnotationMutationOptions<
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

export function getPostDocumentsDocumentIdReprocessMutationKey() {
  return ['documents', '/documents/{document_id}/reprocess', 'POST'] as const
}

export function getPostDocumentsDocumentIdReprocessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['reprocess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['reprocess']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.documents>['reprocess']['post']>[0]
      options?: Parameters<ReturnType<typeof client.documents>['reprocess']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsDocumentIdReprocessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents(toValue(params)).reprocess.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocumentsDocumentIdReprocess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['reprocess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['reprocess']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.documents>['reprocess']['post']>[0]
            options?: Parameters<ReturnType<typeof client.documents>['reprocess']['post']>[1]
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
  const mutationDefaults = getPostDocumentsDocumentIdReprocessMutationOptions<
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

export function getDocumentsDocumentIdReversePageRangeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.documents>['reverse']>[0]>,
) {
  return [
    'documents',
    '/documents/{document_id}/reverse/{page_range}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getDocumentsDocumentIdReversePageRangeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.documents>['reverse']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.documents>['reverse']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDocumentsDocumentIdReversePageRangeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .documents(toValue(params))
        .reverse(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocumentsDocumentIdReversePageRange<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.documents>['reverse']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.documents>['reverse']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.documents>['reverse']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.documents>['reverse']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.documents>['reverse']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentsDocumentIdReversePageRangeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.documents>['reverse']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDocumentsDocumentIdReversePageRangeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .documents(toValue(params))
          .reverse(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostDocumentsDocumentIdStatusDataMutationKey() {
  return ['documents', '/documents/{document_id}/status_data', 'POST'] as const
}

export function getPostDocumentsDocumentIdStatusDataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['status_data']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['status_data']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.documents>['status_data']['post']>[0]
      options?: Parameters<ReturnType<typeof client.documents>['status_data']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsDocumentIdStatusDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .documents(toValue(params))
        .status_data.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocumentsDocumentIdStatusData<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['status_data']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['status_data']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.documents>['status_data']['post']>[0]
            options?: Parameters<ReturnType<typeof client.documents>['status_data']['post']>[1]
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
  const mutationDefaults = getPostDocumentsDocumentIdStatusDataMutationOptions<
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

export function getDocumentsDocumentIdTextQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
) {
  return ['documents', '/documents/{document_id}/text', toValue(params)] as const
}

export function getDocumentsDocumentIdTextQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.documents>['text']['get']>[0],
) {
  return {
    queryKey: computed(() => getDocumentsDocumentIdTextQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .documents(toValue(params))
        .text.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocumentsDocumentIdText<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['text']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['text']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['text']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['text']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentsDocumentIdTextQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['text']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDocumentsDocumentIdTextQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .documents(toValue(params))
          .text.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDocumentsDocumentIdWorkflowQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
) {
  return ['documents', '/documents/{document_id}/workflow', toValue(params)] as const
}

export function getDocumentsDocumentIdWorkflowQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.documents>['workflow']['get']>[0],
) {
  return {
    queryKey: computed(() => getDocumentsDocumentIdWorkflowQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .documents(toValue(params))
        .workflow.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocumentsDocumentIdWorkflow<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['workflow']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['workflow']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['workflow']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['workflow']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentsDocumentIdWorkflowQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['workflow']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDocumentsDocumentIdWorkflowQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .documents(toValue(params))
          .workflow.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostDocumentsInboxIdMutationKey() {
  return ['documents', '/documents/{inbox_id}', 'POST'] as const
}

export function getPostDocumentsInboxIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.documents>['post']>[0]
      options?: Parameters<ReturnType<typeof client.documents>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsInboxIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocumentsInboxId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.documents>['post']>[0]
            options?: Parameters<ReturnType<typeof client.documents>['post']>[1]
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
  const mutationDefaults = getPostDocumentsInboxIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchDocumentsInboxIdCopyInboxMutationKey() {
  return ['documents', '/documents/{inbox_id}/copy_inbox', 'PATCH'] as const
}

export function getPatchDocumentsInboxIdCopyInboxMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['copy_inbox']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['copy_inbox']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.documents>['copy_inbox']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.documents>['copy_inbox']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDocumentsInboxIdCopyInboxMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .documents(toValue(params))
        .copy_inbox.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDocumentsInboxIdCopyInbox<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['copy_inbox']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['copy_inbox']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.documents>['copy_inbox']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.documents>['copy_inbox']['patch']>[1]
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
  const mutationDefaults = getPatchDocumentsInboxIdCopyInboxMutationOptions<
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

export function getPatchDocumentsInboxIdMoveInboxMutationKey() {
  return ['documents', '/documents/{inbox_id}/move_inbox', 'PATCH'] as const
}

export function getPatchDocumentsInboxIdMoveInboxMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['move_inbox']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['move_inbox']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.documents>['move_inbox']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.documents>['move_inbox']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDocumentsInboxIdMoveInboxMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .documents(toValue(params))
        .move_inbox.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDocumentsInboxIdMoveInbox<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['move_inbox']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['move_inbox']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.documents>['move_inbox']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.documents>['move_inbox']['patch']>[1]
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
  const mutationDefaults = getPatchDocumentsInboxIdMoveInboxMutationOptions<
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

export function getFormatsQueryKey() {
  return ['formats', '/formats'] as const
}

export function getFormatsQueryOptions(options?: Parameters<typeof client.formats.get>[0]) {
  return {
    queryKey: getFormatsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.formats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFormats<
  TData = Extract<Awaited<ReturnType<typeof client.formats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.formats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.formats.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.formats.get>>, { error: null }>['data'],
          ReturnType<typeof getFormatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.formats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFormatsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.formats.get({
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

export function getPostFormatsMutationKey() {
  return ['formats', '/formats', 'POST'] as const
}

export function getPostFormatsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.formats.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.formats.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.formats.post>[0]
      options?: Parameters<typeof client.formats.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFormatsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.formats.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFormats<
  TError = Exclude<Awaited<ReturnType<typeof client.formats.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.formats.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.formats.post>[0]
            options?: Parameters<typeof client.formats.post>[1]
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
  const mutationDefaults = getPostFormatsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFormatsDocumentTypesQueryKey() {
  return ['formats', '/formats/document_types'] as const
}

export function getFormatsDocumentTypesQueryOptions(
  options?: Parameters<typeof client.formats.document_types.get>[0],
) {
  return {
    queryKey: getFormatsDocumentTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.formats.document_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFormatsDocumentTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.formats.document_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.formats.document_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.formats.document_types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.formats.document_types.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatsDocumentTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.formats.document_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFormatsDocumentTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.formats.document_types.get({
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

export function getFormatsFormatIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.formats>[0]>,
) {
  return ['formats', '/formats/{format_id}', toValue(params)] as const
}

export function getFormatsFormatIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.formats>[0]>,
  options?: Parameters<ReturnType<typeof client.formats>['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatsFormatIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .formats(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatsFormatId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.formats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.formats>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.formats>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.formats>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.formats>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatsFormatIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.formats>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatsFormatIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .formats(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteFormatsFormatIdMutationKey() {
  return ['formats', '/formats/{format_id}', 'DELETE'] as const
}

export function getDeleteFormatsFormatIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.formats>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.formats>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.formats>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.formats>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.formats>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFormatsFormatIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.formats(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFormatsFormatId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.formats>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.formats>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.formats>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.formats>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.formats>['delete']>[1]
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
  const mutationDefaults = getDeleteFormatsFormatIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchFormatsFormatIdMutationKey() {
  return ['formats', '/formats/{format_id}', 'PATCH'] as const
}

export function getPatchFormatsFormatIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.formats>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.formats>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.formats>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.formats>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.formats>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFormatsFormatIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.formats(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFormatsFormatId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.formats>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.formats>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.formats>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.formats>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.formats>['patch']>[1]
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
  const mutationDefaults = getPatchFormatsFormatIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFormatsScopeTagFieldsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.formats>[0]>,
) {
  return ['formats', '/formats/{scope}/tag_fields', toValue(params)] as const
}

export function getFormatsScopeTagFieldsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.formats>[0]>,
  options?: Parameters<ReturnType<typeof client.formats>['tag_fields']['get']>[0],
) {
  return {
    queryKey: computed(() => getFormatsScopeTagFieldsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .formats(toValue(params))
        .tag_fields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormatsScopeTagFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.formats>['tag_fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.formats>['tag_fields']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.formats>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.formats>['tag_fields']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.formats>['tag_fields']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormatsScopeTagFieldsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.formats>['tag_fields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormatsScopeTagFieldsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .formats(toValue(params))
          .tag_fields.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInboxesQueryKey() {
  return ['inboxes', '/inboxes'] as const
}

export function getInboxesQueryOptions(options?: Parameters<typeof client.inboxes.get>[0]) {
  return {
    queryKey: getInboxesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.inboxes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInboxes<
  TData = Extract<Awaited<ReturnType<typeof client.inboxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inboxes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.inboxes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.inboxes.get>>, { error: null }>['data'],
          ReturnType<typeof getInboxesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inboxes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInboxesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.inboxes.get({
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

export function getPostInboxesMutationKey() {
  return ['inboxes', '/inboxes', 'POST'] as const
}

export function getPostInboxesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.inboxes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.inboxes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.inboxes.post>[0]
      options?: Parameters<typeof client.inboxes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInboxesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inboxes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInboxes<
  TError = Exclude<Awaited<ReturnType<typeof client.inboxes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.inboxes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.inboxes.post>[0]
            options?: Parameters<typeof client.inboxes.post>[1]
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
  const mutationDefaults = getPostInboxesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInboxesInboxIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
) {
  return ['inboxes', '/inboxes/{inbox_id}', toValue(params)] as const
}

export function getInboxesInboxIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.inboxes>['get']>[0],
) {
  return {
    queryKey: computed(() => getInboxesInboxIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .inboxes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInboxesInboxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inboxes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInboxesInboxIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inboxes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInboxesInboxIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .inboxes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteInboxesInboxIdMutationKey() {
  return ['inboxes', '/inboxes/{inbox_id}', 'DELETE'] as const
}

export function getDeleteInboxesInboxIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inboxes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.inboxes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.inboxes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.inboxes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInboxesInboxIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inboxes(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInboxesInboxId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inboxes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.inboxes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.inboxes>['delete']>[1]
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
  const mutationDefaults = getDeleteInboxesInboxIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchInboxesInboxIdMutationKey() {
  return ['inboxes', '/inboxes/{inbox_id}', 'PATCH'] as const
}

export function getPatchInboxesInboxIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inboxes>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.inboxes>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.inboxes>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.inboxes>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchInboxesInboxIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inboxes(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchInboxesInboxId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inboxes>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.inboxes>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.inboxes>['patch']>[1]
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
  const mutationDefaults = getPatchInboxesInboxIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInboxesInboxIdDocumentVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
) {
  return ['inboxes', '/inboxes/{inbox_id}/document_versions', toValue(params)] as const
}

export function getInboxesInboxIdDocumentVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.inboxes>['document_versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getInboxesInboxIdDocumentVersionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .inboxes(toValue(params))
        .document_versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInboxesInboxIdDocumentVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['document_versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['document_versions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['document_versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['document_versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInboxesInboxIdDocumentVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inboxes>['document_versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInboxesInboxIdDocumentVersionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .inboxes(toValue(params))
          .document_versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInboxesInboxIdDocumentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
) {
  return ['inboxes', '/inboxes/{inbox_id}/documents', toValue(params)] as const
}

export function getInboxesInboxIdDocumentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.inboxes>['documents']['get']>[0],
) {
  return {
    queryKey: computed(() => getInboxesInboxIdDocumentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .inboxes(toValue(params))
        .documents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInboxesInboxIdDocuments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['documents']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['documents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['documents']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInboxesInboxIdDocumentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inboxes>['documents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInboxesInboxIdDocumentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .inboxes(toValue(params))
          .documents.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteInboxesInboxIdDocumentsMutationKey() {
  return ['inboxes', '/inboxes/{inbox_id}/documents', 'DELETE'] as const
}

export function getDeleteInboxesInboxIdDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['documents']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.inboxes>['documents']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.inboxes>['documents']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.inboxes>['documents']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInboxesInboxIdDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inboxes(toValue(params)).documents.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInboxesInboxIdDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['documents']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['documents']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.inboxes>['documents']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.inboxes>['documents']['delete']>[1]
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
  const mutationDefaults = getDeleteInboxesInboxIdDocumentsMutationOptions<TError, TOnMutateResult>(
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

export function getInboxesInboxIdPaginatedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.inboxes>['paginated']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inboxes', '/inboxes/{inbox_id}/paginated', toValue(params), keyArgs] as const
}

export function getInboxesInboxIdPaginatedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.inboxes>['paginated']['get']>[0],
) {
  return {
    queryKey: computed(() => getInboxesInboxIdPaginatedQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .inboxes(toValue(params))
        .paginated.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInboxesInboxIdPaginated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['paginated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['paginated']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['paginated']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['paginated']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInboxesInboxIdPaginatedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inboxes>['paginated']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInboxesInboxIdPaginatedQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .inboxes(toValue(params))
          .paginated.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostInboxesInboxIdReprocessMutationKey() {
  return ['inboxes', '/inboxes/{inbox_id}/reprocess', 'POST'] as const
}

export function getPostInboxesInboxIdReprocessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['reprocess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.inboxes>['reprocess']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.inboxes>['reprocess']['post']>[0]
      options?: Parameters<ReturnType<typeof client.inboxes>['reprocess']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInboxesInboxIdReprocessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inboxes(toValue(params)).reprocess.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInboxesInboxIdReprocess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['reprocess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inboxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inboxes>['reprocess']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.inboxes>['reprocess']['post']>[0]
            options?: Parameters<ReturnType<typeof client.inboxes>['reprocess']['post']>[1]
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
  const mutationDefaults = getPostInboxesInboxIdReprocessMutationOptions<TError, TOnMutateResult>(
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

export function getIntegrationsIndexQueryKey() {
  return ['integrations', '/integrations/'] as const
}

export function getIntegrationsIndexQueryOptions(
  options?: Parameters<typeof client.integrations.get>[0],
) {
  return {
    queryKey: getIntegrationsIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.integrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIntegrationsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
          ReturnType<typeof getIntegrationsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIntegrationsIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.integrations.get({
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

export function getPostIntegrationsIndexMutationKey() {
  return ['integrations', '/integrations/', 'POST'] as const
}

export function getPostIntegrationsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.integrations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.integrations.post>[0]
      options?: Parameters<typeof client.integrations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntegrationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIntegrationsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.integrations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.integrations.post>[0]
            options?: Parameters<typeof client.integrations.post>[1]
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
  const mutationDefaults = getPostIntegrationsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIntegrationsIntegrationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.integrations>[0]>,
) {
  return ['integrations', '/integrations/{integration_id}', toValue(params)] as const
}

export function getIntegrationsIntegrationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.integrations>[0]>,
  options?: Parameters<ReturnType<typeof client.integrations>['get']>[0],
) {
  return {
    queryKey: computed(() => getIntegrationsIntegrationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .integrations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIntegrationsIntegrationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.integrations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIntegrationsIntegrationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.integrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIntegrationsIntegrationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .integrations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteIntegrationsIntegrationIdMutationKey() {
  return ['integrations', '/integrations/{integration_id}', 'DELETE'] as const
}

export function getDeleteIntegrationsIntegrationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.integrations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integrations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.integrations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.integrations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIntegrationsIntegrationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIntegrationsIntegrationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.integrations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.integrations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.integrations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.integrations>['delete']>[1]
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
  const mutationDefaults = getDeleteIntegrationsIntegrationIdMutationOptions<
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

export function getPatchIntegrationsIntegrationIdMutationKey() {
  return ['integrations', '/integrations/{integration_id}', 'PATCH'] as const
}

export function getPatchIntegrationsIntegrationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.integrations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integrations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.integrations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.integrations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIntegrationsIntegrationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchIntegrationsIntegrationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.integrations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.integrations>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.integrations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.integrations>['patch']>[1]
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
  const mutationDefaults = getPatchIntegrationsIntegrationIdMutationOptions<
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

export function getIntegrationsIntegrationIdActivateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.integrations>[0]>,
  options: Parameters<ReturnType<typeof client.integrations>['activate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'integrations',
    '/integrations/{integration_id}/activate',
    toValue(params),
    keyArgs,
  ] as const
}

export function getIntegrationsIntegrationIdActivateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.integrations>[0]>,
  options: Parameters<ReturnType<typeof client.integrations>['activate']['get']>[0],
) {
  return {
    queryKey: computed(() => getIntegrationsIntegrationIdActivateQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .integrations(toValue(params))
        .activate.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIntegrationsIntegrationIdActivate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['activate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['activate']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.integrations>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.integrations>['activate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.integrations>['activate']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIntegrationsIntegrationIdActivateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.integrations>['activate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIntegrationsIntegrationIdActivateQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .integrations(toValue(params))
          .activate.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPredictorSettingsQueryKey() {
  return ['predictor_settings', '/predictor_settings'] as const
}

export function getPredictorSettingsQueryOptions(
  options?: Parameters<typeof client.predictor_settings.get>[0],
) {
  return {
    queryKey: getPredictorSettingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.predictor_settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePredictorSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.predictor_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.predictor_settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.predictor_settings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.predictor_settings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPredictorSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.predictor_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPredictorSettingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.predictor_settings.get({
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

export function getPredictorSettingsScopeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.predictor_settings>[0]>,
) {
  return ['predictor_settings', '/predictor_settings/{scope}', toValue(params)] as const
}

export function getPredictorSettingsScopeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.predictor_settings>[0]>,
  options?: Parameters<ReturnType<typeof client.predictor_settings>['get']>[0],
) {
  return {
    queryKey: computed(() => getPredictorSettingsScopeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .predictor_settings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePredictorSettingsScope<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.predictor_settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.predictor_settings>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.predictor_settings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.predictor_settings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.predictor_settings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPredictorSettingsScopeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.predictor_settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPredictorSettingsScopeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .predictor_settings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeletePredictorSettingsScopeMutationKey() {
  return ['predictor_settings', '/predictor_settings/{scope}', 'DELETE'] as const
}

export function getDeletePredictorSettingsScopeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.predictor_settings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.predictor_settings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.predictor_settings>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.predictor_settings>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.predictor_settings>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePredictorSettingsScopeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.predictor_settings(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePredictorSettingsScope<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.predictor_settings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.predictor_settings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.predictor_settings>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.predictor_settings>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.predictor_settings>['delete']>[1]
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
  const mutationDefaults = getDeletePredictorSettingsScopeMutationOptions<TError, TOnMutateResult>(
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

export function getPatchPredictorSettingsScopeMutationKey() {
  return ['predictor_settings', '/predictor_settings/{scope}', 'PATCH'] as const
}

export function getPatchPredictorSettingsScopeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.predictor_settings>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.predictor_settings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.predictor_settings>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.predictor_settings>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.predictor_settings>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPredictorSettingsScopeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.predictor_settings(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPredictorSettingsScope<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.predictor_settings>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.predictor_settings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.predictor_settings>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.predictor_settings>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.predictor_settings>['patch']>[1]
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
  const mutationDefaults = getPatchPredictorSettingsScopeMutationOptions<TError, TOnMutateResult>(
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

export function getProjectsQueryKey() {
  return ['projects', '/projects'] as const
}

export function getProjectsQueryOptions(options?: Parameters<typeof client.projects.get>[0]) {
  return {
    queryKey: getProjectsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProjects<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
          ReturnType<typeof getProjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProjectsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.projects.get({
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

export function getPostProjectsMutationKey() {
  return ['projects', '/projects', 'POST'] as const
}

export function getPostProjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.projects.post>[0]
      options?: Parameters<typeof client.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.projects.post>[0]
            options?: Parameters<typeof client.projects.post>[1]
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
  const mutationDefaults = getPostProjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsProjectIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
) {
  return ['projects', '/projects/{project_id}', toValue(params)] as const
}

export function getProjectsProjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteProjectsProjectIdMutationKey() {
  return ['projects', '/projects/{project_id}', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.projects>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.projects>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['delete']>[1]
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
  const mutationDefaults = getDeleteProjectsProjectIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchProjectsProjectIdMutationKey() {
  return ['projects', '/projects/{project_id}', 'PATCH'] as const
}

export function getPatchProjectsProjectIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchProjectsProjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.projects>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['patch']>[1]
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
  const mutationDefaults = getPatchProjectsProjectIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReportsQueryKey() {
  return ['reports', '/reports'] as const
}

export function getReportsQueryOptions(options?: Parameters<typeof client.reports.get>[0]) {
  return {
    queryKey: getReportsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReports<
  TData = Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
          ReturnType<typeof getReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.reports.get({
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

export function getPostReportsMutationKey() {
  return ['reports', '/reports', 'POST'] as const
}

export function getPostReportsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reports.post>[0]
      options?: Parameters<typeof client.reports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReports<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.reports.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.reports.post>[0]
            options?: Parameters<typeof client.reports.post>[1]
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
  const mutationDefaults = getPostReportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostReportsGenerateMutationKey() {
  return ['reports', '/reports/generate', 'POST'] as const
}

export function getPostReportsGenerateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.generate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reports.generate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reports.generate.post>[0]
      options?: Parameters<typeof client.reports.generate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportsGenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reports.generate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportsGenerate<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.generate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.reports.generate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.reports.generate.post>[0]
            options?: Parameters<typeof client.reports.generate.post>[1]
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
  const mutationDefaults = getPostReportsGenerateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReportsReportIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.reports>[0]>,
) {
  return ['reports', '/reports/{report_id}', toValue(params)] as const
}

export function getReportsReportIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.reports>[0]>,
  options?: Parameters<ReturnType<typeof client.reports>['get']>[0],
) {
  return {
    queryKey: computed(() => getReportsReportIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .reports(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReportsReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.reports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportsReportIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReportsReportIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .reports(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteReportsReportIdMutationKey() {
  return ['reports', '/reports/{report_id}', 'DELETE'] as const
}

export function getDeleteReportsReportIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.reports>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reports>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.reports>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.reports>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteReportsReportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reports(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteReportsReportId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.reports>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reports>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.reports>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.reports>['delete']>[1]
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
  const mutationDefaults = getDeleteReportsReportIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchReportsReportIdMutationKey() {
  return ['reports', '/reports/{report_id}', 'PATCH'] as const
}

export function getPatchReportsReportIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.reports>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reports>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.reports>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.reports>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchReportsReportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reports(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchReportsReportId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.reports>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reports>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.reports>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.reports>['patch']>[1]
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
  const mutationDefaults = getPatchReportsReportIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostReportsReportIdGenerateMutationKey() {
  return ['reports', '/reports/{report_id}/generate', 'POST'] as const
}

export function getPostReportsReportIdGenerateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports>['generate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.reports>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reports>['generate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.reports>['generate']['post']>[0]
      options: Parameters<ReturnType<typeof client.reports>['generate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportsReportIdGenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reports(toValue(params)).generate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportsReportIdGenerate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reports>['generate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.reports>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reports>['generate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.reports>['generate']['post']>[0]
            options: Parameters<ReturnType<typeof client.reports>['generate']['post']>[1]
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
  const mutationDefaults = getPostReportsReportIdGenerateMutationOptions<TError, TOnMutateResult>(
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

export function getRolesQueryKey() {
  return ['roles', '/roles'] as const
}

export function getRolesQueryOptions(options?: Parameters<typeof client.roles.get>[0]) {
  return {
    queryKey: getRolesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRoles<
  TData = Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
          ReturnType<typeof getRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRolesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.roles.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.roles.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.roles.post>[0]
            options?: Parameters<typeof client.roles.post>[1]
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

export function getRolesRoleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>,
) {
  return ['roles', '/roles/{role_id}', toValue(params)] as const
}

export function getRolesRoleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>,
  options?: Parameters<ReturnType<typeof client.roles>['get']>[0],
) {
  return {
    queryKey: computed(() => getRolesRoleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .roles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRolesRoleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRolesRoleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRolesRoleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .roles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteRolesRoleIdMutationKey() {
  return ['roles', '/roles/{role_id}', 'DELETE'] as const
}

export function getDeleteRolesRoleIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>) {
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
    mutationKey: getDeleteRolesRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roles(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRolesRoleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRolesRoleIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchRolesRoleIdMutationKey() {
  return ['roles', '/roles/{role_id}', 'PATCH'] as const
}

export function getPatchRolesRoleIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.roles>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.roles>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.roles>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRolesRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roles(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRolesRoleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.roles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRolesRoleIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRuleConfigQueryKey() {
  return ['rule_config', '/rule_config'] as const
}

export function getRuleConfigQueryOptions(options?: Parameters<typeof client.rule_config.get>[0]) {
  return {
    queryKey: getRuleConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rule_config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRuleConfig<
  TData = Extract<Awaited<ReturnType<typeof client.rule_config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rule_config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.rule_config.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.rule_config.get>>, { error: null }>['data'],
          ReturnType<typeof getRuleConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rule_config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRuleConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rule_config.get({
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

export function getPostRuleConfigRuleEntityIndexMutationKey() {
  return ['rule_config', '/rule_config/rule_entity/', 'POST'] as const
}

export function getPostRuleConfigRuleEntityIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rule_config.rule_entity.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.rule_config.rule_entity.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.rule_config.rule_entity.post>[0]
      options?: Parameters<typeof client.rule_config.rule_entity.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRuleConfigRuleEntityIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rule_config.rule_entity.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRuleConfigRuleEntityIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.rule_config.rule_entity.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.rule_config.rule_entity.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.rule_config.rule_entity.post>[0]
            options?: Parameters<typeof client.rule_config.rule_entity.post>[1]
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
  const mutationDefaults = getPostRuleConfigRuleEntityIndexMutationOptions<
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

export function getPostRuleConfigRuleEntityDocumentIdMutationKey() {
  return ['rule_config', '/rule_config/rule_entity/{document_id}', 'POST'] as const
}

export function getPostRuleConfigRuleEntityDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rule_config.rule_entity>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rule_config.rule_entity>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rule_config.rule_entity>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.rule_config.rule_entity>['post']>[0]
      options?: Parameters<ReturnType<typeof client.rule_config.rule_entity>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRuleConfigRuleEntityDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rule_config
        .rule_entity(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRuleConfigRuleEntityDocumentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rule_config.rule_entity>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rule_config.rule_entity>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rule_config.rule_entity>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.rule_config.rule_entity>['post']>[0]
            options?: Parameters<ReturnType<typeof client.rule_config.rule_entity>['post']>[1]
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
  const mutationDefaults = getPostRuleConfigRuleEntityDocumentIdMutationOptions<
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

export function getPostRuleConfigWhereToSearchDocumentIdMutationKey() {
  return ['rule_config', '/rule_config/where_to_search/{document_id}', 'POST'] as const
}

export function getPostRuleConfigWhereToSearchDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rule_config.where_to_search>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rule_config.where_to_search>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rule_config.where_to_search>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.rule_config.where_to_search>['post']>[0]
      options?: Parameters<ReturnType<typeof client.rule_config.where_to_search>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRuleConfigWhereToSearchDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rule_config
        .where_to_search(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRuleConfigWhereToSearchDocumentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rule_config.where_to_search>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rule_config.where_to_search>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rule_config.where_to_search>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.rule_config.where_to_search>['post']>[0]
            options?: Parameters<ReturnType<typeof client.rule_config.where_to_search>['post']>[1]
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
  const mutationDefaults = getPostRuleConfigWhereToSearchDocumentIdMutationOptions<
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

export function getRuleConfigScopeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rule_config>[0]>,
) {
  return ['rule_config', '/rule_config/{scope}', toValue(params)] as const
}

export function getRuleConfigScopeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rule_config>[0]>,
  options?: Parameters<ReturnType<typeof client.rule_config>['get']>[0],
) {
  return {
    queryKey: computed(() => getRuleConfigScopeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .rule_config(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRuleConfigScope<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rule_config>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rule_config>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rule_config>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rule_config>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rule_config>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRuleConfigScopeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rule_config>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRuleConfigScopeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .rule_config(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteRuleConfigScopeMutationKey() {
  return ['rule_config', '/rule_config/{scope}', 'DELETE'] as const
}

export function getDeleteRuleConfigScopeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rule_config>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rule_config>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rule_config>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.rule_config>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.rule_config>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRuleConfigScopeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rule_config(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRuleConfigScope<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rule_config>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rule_config>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rule_config>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.rule_config>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.rule_config>['delete']>[1]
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
  const mutationDefaults = getDeleteRuleConfigScopeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchRuleConfigScopeMutationKey() {
  return ['rule_config', '/rule_config/{scope}', 'PATCH'] as const
}

export function getPatchRuleConfigScopeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rule_config>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rule_config>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rule_config>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.rule_config>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.rule_config>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRuleConfigScopeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rule_config(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRuleConfigScope<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rule_config>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rule_config>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rule_config>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.rule_config>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.rule_config>['patch']>[1]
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
  const mutationDefaults = getPatchRuleConfigScopeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSamplingSettingsQueryKey() {
  return ['sampling_settings', '/sampling_settings'] as const
}

export function getSamplingSettingsQueryOptions(
  options?: Parameters<typeof client.sampling_settings.get>[0],
) {
  return {
    queryKey: getSamplingSettingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sampling_settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSamplingSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.sampling_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sampling_settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.sampling_settings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.sampling_settings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSamplingSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sampling_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSamplingSettingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sampling_settings.get({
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

export function getSamplingSettingsScopeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sampling_settings>[0]>,
) {
  return ['sampling_settings', '/sampling_settings/{scope}', toValue(params)] as const
}

export function getSamplingSettingsScopeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sampling_settings>[0]>,
  options?: Parameters<ReturnType<typeof client.sampling_settings>['get']>[0],
) {
  return {
    queryKey: computed(() => getSamplingSettingsScopeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sampling_settings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSamplingSettingsScope<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sampling_settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sampling_settings>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sampling_settings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sampling_settings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sampling_settings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSamplingSettingsScopeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sampling_settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSamplingSettingsScopeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sampling_settings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSamplingSettingsScopeMutationKey() {
  return ['sampling_settings', '/sampling_settings/{scope}', 'DELETE'] as const
}

export function getDeleteSamplingSettingsScopeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sampling_settings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sampling_settings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sampling_settings>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sampling_settings>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sampling_settings>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSamplingSettingsScopeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sampling_settings(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSamplingSettingsScope<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sampling_settings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sampling_settings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sampling_settings>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sampling_settings>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sampling_settings>['delete']>[1]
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
  const mutationDefaults = getDeleteSamplingSettingsScopeMutationOptions<TError, TOnMutateResult>(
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

export function getPatchSamplingSettingsScopeMutationKey() {
  return ['sampling_settings', '/sampling_settings/{scope}', 'PATCH'] as const
}

export function getPatchSamplingSettingsScopeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sampling_settings>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sampling_settings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sampling_settings>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sampling_settings>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.sampling_settings>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSamplingSettingsScopeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sampling_settings(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSamplingSettingsScope<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sampling_settings>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sampling_settings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sampling_settings>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sampling_settings>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sampling_settings>['patch']>[1]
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
  const mutationDefaults = getPatchSamplingSettingsScopeMutationOptions<TError, TOnMutateResult>(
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

export function getSettingsDashboardQueryKey(
  options?: Parameters<typeof client.settings.dashboard.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['settings', '/settings/dashboard', keyArgs] as const
}

export function getSettingsDashboardQueryOptions(
  options?: Parameters<typeof client.settings.dashboard.get>[0],
) {
  return {
    queryKey: getSettingsDashboardQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.dashboard.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSettingsDashboard<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.dashboard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.dashboard.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.dashboard.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.settings.dashboard.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsDashboardQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.dashboard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsDashboardQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.dashboard.get({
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

export function getPatchSettingsDashboardMutationKey() {
  return ['settings', '/settings/dashboard', 'PATCH'] as const
}

export function getPatchSettingsDashboardMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.dashboard.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.settings.dashboard.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.settings.dashboard.patch>[0]
      options?: Parameters<typeof client.settings.dashboard.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSettingsDashboardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.dashboard.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSettingsDashboard<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.dashboard.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.dashboard.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.settings.dashboard.patch>[0]
            options?: Parameters<typeof client.settings.dashboard.patch>[1]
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
  const mutationDefaults = getPatchSettingsDashboardMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSettingsReviewQueryKey(
  options?: Parameters<typeof client.settings.review.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['settings', '/settings/review', keyArgs] as const
}

export function getSettingsReviewQueryOptions(
  options?: Parameters<typeof client.settings.review.get>[0],
) {
  return {
    queryKey: getSettingsReviewQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.review.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSettingsReview<
  TData = Extract<Awaited<ReturnType<typeof client.settings.review.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.review.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.settings.review.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.settings.review.get>>, { error: null }>['data'],
          ReturnType<typeof getSettingsReviewQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.review.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsReviewQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.review.get({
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

export function getPatchSettingsReviewMutationKey() {
  return ['settings', '/settings/review', 'PATCH'] as const
}

export function getPatchSettingsReviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.review.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.settings.review.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.settings.review.patch>[0]
      options?: Parameters<typeof client.settings.review.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSettingsReviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.review.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSettingsReview<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.review.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.review.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.settings.review.patch>[0]
            options?: Parameters<typeof client.settings.review.patch>[1]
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
  const mutationDefaults = getPatchSettingsReviewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSsoConfigQueryKey() {
  return ['sso', '/sso/config'] as const
}

export function getSsoConfigQueryOptions(options?: Parameters<typeof client.sso.config.get>[0]) {
  return {
    queryKey: getSsoConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sso.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSsoConfig<
  TData = Extract<Awaited<ReturnType<typeof client.sso.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sso.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sso.config.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sso.config.get>>, { error: null }>['data'],
          ReturnType<typeof getSsoConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sso.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSsoConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sso.config.get({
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

export function getPostSsoConfigMutationKey() {
  return ['sso', '/sso/config', 'POST'] as const
}

export function getPostSsoConfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sso.config.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sso.config.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sso.config.post>[0]
      options?: Parameters<typeof client.sso.config.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSsoConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sso.config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSsoConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.sso.config.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sso.config.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sso.config.post>[0]
            options?: Parameters<typeof client.sso.config.post>[1]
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
  const mutationDefaults = getPostSsoConfigMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSsoConfigSsoConfigIdMutationKey() {
  return ['sso', '/sso/config/{sso_config_id}', 'DELETE'] as const
}

export function getDeleteSsoConfigSsoConfigIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.config>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sso.config>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sso.config>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sso.config>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sso.config>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSsoConfigSsoConfigIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sso.config(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSsoConfigSsoConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso.config>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sso.config>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sso.config>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sso.config>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sso.config>['delete']>[1]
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
  const mutationDefaults = getDeleteSsoConfigSsoConfigIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostSsoLoginMutationKey() {
  return ['sso', '/sso/login', 'POST'] as const
}

export function getPostSsoLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sso.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sso.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sso.login.post>[0]
      options?: Parameters<typeof client.sso.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSsoLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sso.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSsoLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.sso.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sso.login.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sso.login.post>[0]
            options?: Parameters<typeof client.sso.login.post>[1]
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
  const mutationDefaults = getPostSsoLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStatsUsageQueryKey(options: Parameters<typeof client.stats.usage.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/usage', keyArgs] as const
}

export function getStatsUsageQueryOptions(options: Parameters<typeof client.stats.usage.get>[0]) {
  return {
    queryKey: getStatsUsageQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.usage.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatsUsage<
  TData = Extract<Awaited<ReturnType<typeof client.stats.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.usage.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stats.usage.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stats.usage.get>>, { error: null }>['data'],
          ReturnType<typeof getStatsUsageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stats.usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatsUsageQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.usage.get({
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

export function getStatsInboxIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats>[0]>,
  options?: Parameters<ReturnType<typeof client.stats>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/{inbox_id}', toValue(params), keyArgs] as const
}

export function getStatsInboxIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats>[0]>,
  options?: Parameters<ReturnType<typeof client.stats>['get']>[0],
) {
  return {
    queryKey: computed(() => getStatsInboxIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .stats(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStatsInboxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stats>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stats>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stats>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stats>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsInboxIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stats>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStatsInboxIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .stats(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsInboxIdAutomationBlockersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats>[0]>,
  options?: Parameters<ReturnType<typeof client.stats>['automation_blockers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/{inbox_id}/automation_blockers', toValue(params), keyArgs] as const
}

export function getStatsInboxIdAutomationBlockersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats>[0]>,
  options?: Parameters<ReturnType<typeof client.stats>['automation_blockers']['get']>[0],
) {
  return {
    queryKey: computed(() => getStatsInboxIdAutomationBlockersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .stats(toValue(params))
        .automation_blockers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStatsInboxIdAutomationBlockers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stats>['automation_blockers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stats>['automation_blockers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stats>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stats>['automation_blockers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stats>['automation_blockers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsInboxIdAutomationBlockersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stats>['automation_blockers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStatsInboxIdAutomationBlockersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .stats(toValue(params))
          .automation_blockers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostStatsInboxIdBlueDotsMutationKey() {
  return ['stats', '/stats/{inbox_id}/blue_dots', 'POST'] as const
}

export function getPostStatsInboxIdBlueDotsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stats>['blue_dots']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.stats>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stats>['blue_dots']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.stats>['blue_dots']['post']>[0]
      options?: Parameters<ReturnType<typeof client.stats>['blue_dots']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStatsInboxIdBlueDotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stats(toValue(params)).blue_dots.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStatsInboxIdBlueDots<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stats>['blue_dots']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stats>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stats>['blue_dots']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.stats>['blue_dots']['post']>[0]
            options?: Parameters<ReturnType<typeof client.stats>['blue_dots']['post']>[1]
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
  const mutationDefaults = getPostStatsInboxIdBlueDotsMutationOptions<TError, TOnMutateResult>(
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

export function getStatsInboxIdEvaluatedVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats>[0]>,
  options?: Parameters<ReturnType<typeof client.stats>['evaluated_versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/{inbox_id}/evaluated_versions', toValue(params), keyArgs] as const
}

export function getStatsInboxIdEvaluatedVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats>[0]>,
  options?: Parameters<ReturnType<typeof client.stats>['evaluated_versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getStatsInboxIdEvaluatedVersionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .stats(toValue(params))
        .evaluated_versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStatsInboxIdEvaluatedVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stats>['evaluated_versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stats>['evaluated_versions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stats>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stats>['evaluated_versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stats>['evaluated_versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsInboxIdEvaluatedVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stats>['evaluated_versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStatsInboxIdEvaluatedVersionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .stats(toValue(params))
          .evaluated_versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsInboxIdProcessingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats>[0]>,
  options?: Parameters<ReturnType<typeof client.stats>['processing']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/{inbox_id}/processing', toValue(params), keyArgs] as const
}

export function getStatsInboxIdProcessingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats>[0]>,
  options?: Parameters<ReturnType<typeof client.stats>['processing']['get']>[0],
) {
  return {
    queryKey: computed(() => getStatsInboxIdProcessingQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .stats(toValue(params))
        .processing.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStatsInboxIdProcessing<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stats>['processing']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stats>['processing']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stats>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stats>['processing']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stats>['processing']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsInboxIdProcessingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stats>['processing']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStatsInboxIdProcessingQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .stats(toValue(params))
          .processing.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsInboxIdVolumeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats>[0]>,
  options?: Parameters<ReturnType<typeof client.stats>['volume']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/{inbox_id}/volume', toValue(params), keyArgs] as const
}

export function getStatsInboxIdVolumeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats>[0]>,
  options?: Parameters<ReturnType<typeof client.stats>['volume']['get']>[0],
) {
  return {
    queryKey: computed(() => getStatsInboxIdVolumeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .stats(toValue(params))
        .volume.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStatsInboxIdVolume<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stats>['volume']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stats>['volume']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stats>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stats>['volume']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stats>['volume']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsInboxIdVolumeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stats>['volume']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStatsInboxIdVolumeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .stats(toValue(params))
          .volume.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsScopeAccuracyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats>[0]>,
  options?: Parameters<ReturnType<typeof client.stats>['accuracy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/{scope}/accuracy', toValue(params), keyArgs] as const
}

export function getStatsScopeAccuracyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats>[0]>,
  options?: Parameters<ReturnType<typeof client.stats>['accuracy']['get']>[0],
) {
  return {
    queryKey: computed(() => getStatsScopeAccuracyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .stats(toValue(params))
        .accuracy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStatsScopeAccuracy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stats>['accuracy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stats>['accuracy']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stats>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stats>['accuracy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stats>['accuracy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsScopeAccuracyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stats>['accuracy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStatsScopeAccuracyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .stats(toValue(params))
          .accuracy.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsScopeStpQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stats>[0]>,
  options?: Parameters<ReturnType<typeof client.stats>['stp']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/{scope}/stp', toValue(params), keyArgs] as const
}

export function getStatsScopeStpQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stats>[0]>,
  options?: Parameters<ReturnType<typeof client.stats>['stp']['get']>[0],
) {
  return {
    queryKey: computed(() => getStatsScopeStpQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .stats(toValue(params))
        .stp.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStatsScopeStp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stats>['stp']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stats>['stp']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stats>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stats>['stp']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stats>['stp']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsScopeStpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stats>['stp']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStatsScopeStpQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .stats(toValue(params))
          .stp.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStyleCustomCssQueryKey() {
  return ['style', '/style/custom.css'] as const
}

export function getStyleCustomCssQueryOptions(
  options?: Parameters<(typeof client.style)['custom.css']['get']>[0],
) {
  return {
    queryKey: getStyleCustomCssQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.style['custom.css'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStyleCustomCss<
  TData = Extract<
    Awaited<ReturnType<(typeof client.style)['custom.css']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.style)['custom.css']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.style)['custom.css']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.style)['custom.css']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStyleCustomCssQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.style)['custom.css']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStyleCustomCssQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.style['custom.css'].get({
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

export function getPostStyleCustomCssMutationKey() {
  return ['style', '/style/custom.css', 'POST'] as const
}

export function getPostStyleCustomCssMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.style)['custom.css']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.style)['custom.css']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.style)['custom.css']['post']>[0]
      options?: Parameters<(typeof client.style)['custom.css']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStyleCustomCssMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.style['custom.css'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStyleCustomCss<
  TError = Exclude<Awaited<ReturnType<(typeof client.style)['custom.css']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.style)['custom.css']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.style)['custom.css']['post']>[0]
            options?: Parameters<(typeof client.style)['custom.css']['post']>[1]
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
  const mutationDefaults = getPostStyleCustomCssMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStyleLogoPngQueryKey() {
  return ['style', '/style/logo.png'] as const
}

export function getStyleLogoPngQueryOptions(
  options?: Parameters<(typeof client.style)['logo.png']['get']>[0],
) {
  return {
    queryKey: getStyleLogoPngQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.style['logo.png'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStyleLogoPng<
  TData = Extract<
    Awaited<ReturnType<(typeof client.style)['logo.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.style)['logo.png']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.style)['logo.png']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.style)['logo.png']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStyleLogoPngQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.style)['logo.png']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStyleLogoPngQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.style['logo.png'].get({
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

export function getPostStyleLogoPngMutationKey() {
  return ['style', '/style/logo.png', 'POST'] as const
}

export function getPostStyleLogoPngMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.style)['logo.png']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.style)['logo.png']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.style)['logo.png']['post']>[0]
      options?: Parameters<(typeof client.style)['logo.png']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStyleLogoPngMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.style['logo.png'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStyleLogoPng<
  TError = Exclude<Awaited<ReturnType<(typeof client.style)['logo.png']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.style)['logo.png']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.style)['logo.png']['post']>[0]
            options?: Parameters<(typeof client.style)['logo.png']['post']>[1]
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
  const mutationDefaults = getPostStyleLogoPngMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTenantMutationKey() {
  return ['tenant', '/tenant', 'DELETE'] as const
}

export function getDeleteTenantMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tenant.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tenant.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.tenant.delete>[0]
      options?: Parameters<typeof client.tenant.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTenantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tenant.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTenant<
  TError = Exclude<Awaited<ReturnType<typeof client.tenant.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tenant.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.tenant.delete>[0]
            options?: Parameters<typeof client.tenant.delete>[1]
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
  const mutationDefaults = getDeleteTenantMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchTenantActivateMutationKey() {
  return ['tenant', '/tenant/activate', 'PATCH'] as const
}

export function getPatchTenantActivateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tenant.activate.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tenant.activate.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tenant.activate.patch>[0]
      options?: Parameters<typeof client.tenant.activate.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTenantActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tenant.activate.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTenantActivate<
  TError = Exclude<Awaited<ReturnType<typeof client.tenant.activate.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.tenant.activate.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.tenant.activate.patch>[0]
            options?: Parameters<typeof client.tenant.activate.patch>[1]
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
  const mutationDefaults = getPatchTenantActivateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getThresholdSettingsQueryKey() {
  return ['threshold_settings', '/threshold_settings'] as const
}

export function getThresholdSettingsQueryOptions(
  options?: Parameters<typeof client.threshold_settings.get>[0],
) {
  return {
    queryKey: getThresholdSettingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.threshold_settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useThresholdSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.threshold_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.threshold_settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.threshold_settings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.threshold_settings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getThresholdSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.threshold_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getThresholdSettingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.threshold_settings.get({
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

export function getThresholdSettingsScopeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.threshold_settings>[0]>,
  options?: Parameters<ReturnType<typeof client.threshold_settings>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['threshold_settings', '/threshold_settings/{scope}', toValue(params), keyArgs] as const
}

export function getThresholdSettingsScopeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.threshold_settings>[0]>,
  options?: Parameters<ReturnType<typeof client.threshold_settings>['get']>[0],
) {
  return {
    queryKey: computed(() => getThresholdSettingsScopeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .threshold_settings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useThresholdSettingsScope<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.threshold_settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.threshold_settings>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.threshold_settings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.threshold_settings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.threshold_settings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getThresholdSettingsScopeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.threshold_settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getThresholdSettingsScopeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .threshold_settings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteThresholdSettingsScopeMutationKey() {
  return ['threshold_settings', '/threshold_settings/{scope}', 'DELETE'] as const
}

export function getDeleteThresholdSettingsScopeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.threshold_settings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.threshold_settings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.threshold_settings>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.threshold_settings>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.threshold_settings>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteThresholdSettingsScopeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.threshold_settings(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteThresholdSettingsScope<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.threshold_settings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.threshold_settings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.threshold_settings>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.threshold_settings>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.threshold_settings>['delete']>[1]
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
  const mutationDefaults = getDeleteThresholdSettingsScopeMutationOptions<TError, TOnMutateResult>(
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

export function getPatchThresholdSettingsScopeMutationKey() {
  return ['threshold_settings', '/threshold_settings/{scope}', 'PATCH'] as const
}

export function getPatchThresholdSettingsScopeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.threshold_settings>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.threshold_settings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.threshold_settings>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.threshold_settings>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.threshold_settings>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchThresholdSettingsScopeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.threshold_settings(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchThresholdSettingsScope<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.threshold_settings>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.threshold_settings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.threshold_settings>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.threshold_settings>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.threshold_settings>['patch']>[1]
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
  const mutationDefaults = getPatchThresholdSettingsScopeMutationOptions<TError, TOnMutateResult>(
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

export function getUsersQueryKey() {
  return ['users', '/users'] as const
}

export function getUsersQueryOptions(options?: Parameters<typeof client.users.get>[0]) {
  return {
    queryKey: getUsersQueryKey(),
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
      queryKey: getUsersQueryKey(),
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

export function getUsersMeQueryKey() {
  return ['users', '/users/me'] as const
}

export function getUsersMeQueryOptions(options?: Parameters<typeof client.users.me.get>[0]) {
  return {
    queryKey: getUsersMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.me.get({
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

export function getPostUsersMeChangePasswordMutationKey() {
  return ['users', '/users/me/change_password', 'POST'] as const
}

export function getPostUsersMeChangePasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.change_password.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.users.me.change_password.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.users.me.change_password.post>[0]
      options?: Parameters<typeof client.users.me.change_password.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMeChangePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.me.change_password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersMeChangePassword<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.change_password.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.me.change_password.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.users.me.change_password.post>[0]
            options?: Parameters<typeof client.users.me.change_password.post>[1]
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
  const mutationDefaults = getPostUsersMeChangePasswordMutationOptions<TError, TOnMutateResult>()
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
  return ['users', '/users/{user_id}', toValue(params)] as const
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
  return ['users', '/users/{user_id}', 'DELETE'] as const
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
  return ['users', '/users/{user_id}', 'PATCH'] as const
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
