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

export function getAboutReleaseNotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.about.release_notes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.about.release_notes.get>>['error'], null>,
>(options?: Parameters<typeof client.about.release_notes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.about.release_notes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAboutReleaseNotesQueryKey>
  >({
    queryKey: getAboutReleaseNotesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.about.release_notes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.about.release_notes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAboutReleaseNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.about.release_notes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAboutReleaseNotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAboutReleaseNotes<
  TData = Extract<
    Awaited<ReturnType<typeof client.about.release_notes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.about.release_notes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.about.release_notes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAboutReleaseNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.about.release_notes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAboutReleaseNotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAboutVersionQueryKey() {
  return ['about', '/about/version'] as const
}

export function getAboutVersionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.about.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.about.version.get>>['error'], null>,
>(options?: Parameters<typeof client.about.version.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.about.version.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAboutVersionQueryKey>
  >({
    queryKey: getAboutVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.about.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAboutVersion<
  TData = Extract<Awaited<ReturnType<typeof client.about.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.about.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.about.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAboutVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.about.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAboutVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAboutVersion<
  TData = Extract<Awaited<ReturnType<typeof client.about.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.about.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.about.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAboutVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.about.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAboutVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.post>[0]
          options?: Parameters<typeof client.auth.post>[1]
        },
        TOnMutateResult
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

export function getAuthApiKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.auth)['api-key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.auth)['api-key']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.auth)['api-key']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.auth)['api-key']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthApiKeyQueryKey>
  >({
    queryKey: getAuthApiKeyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth['api-key'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.auth)['api-key']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthApiKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.auth)['api-key']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthApiKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthApiKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client.auth)['api-key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.auth)['api-key']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.auth)['api-key']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthApiKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.auth)['api-key']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthApiKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<(typeof client.auth)['api-key']['inbox']>[0],
) {
  return ['auth', '/auth/api-key/inbox/{inbox_id}', params] as const
}

export function getAuthApiKeyInboxInboxIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']['inbox']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']['inbox']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.auth)['api-key']['inbox']>[0],
  options?: Parameters<ReturnType<(typeof client.auth)['api-key']['inbox']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']['inbox']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthApiKeyInboxInboxIdQueryKey>
  >({
    queryKey: getAuthApiKeyInboxInboxIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth['api-key']
        .inbox(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.auth)['api-key']['inbox']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']['inbox']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthApiKeyInboxInboxIdQueryKey>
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
      ...getAuthApiKeyInboxInboxIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuthApiKeyInboxInboxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']['inbox']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']['inbox']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.auth)['api-key']['inbox']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']['inbox']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthApiKeyInboxInboxIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.auth)['api-key']['inbox']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuthApiKeyInboxInboxIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<(typeof client.auth)['api-key']['inbox']>[0]) {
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
      const { data, error } = await client.auth['api-key'].inbox(params).post(body, options)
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
  params: Parameters<(typeof client.auth)['api-key']['inbox']>[0],
  options?: {
    mutation?: Omit<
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

export function getAuthApiKeyKeyQueryKey(params: Parameters<(typeof client.auth)['api-key']>[0]) {
  return ['auth', '/auth/api-key/{key}', params] as const
}

export function getAuthApiKeyKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.auth)['api-key']>[0],
  options?: Parameters<ReturnType<(typeof client.auth)['api-key']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthApiKeyKeyQueryKey>
  >({
    queryKey: getAuthApiKeyKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth['api-key'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.auth)['api-key']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthApiKeyKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.auth)['api-key']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthApiKeyKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthApiKeyKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.auth)['api-key']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.auth)['api-key']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthApiKeyKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.auth)['api-key']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthApiKeyKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<(typeof client.auth)['api-key']>[0]) {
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
      const { data, error } = await client.auth['api-key'](params).delete(body, options)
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
  params: Parameters<(typeof client.auth)['api-key']>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<(typeof client.auth)['api-key']>[0]) {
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
      const { data, error } = await client.auth['api-key'](params).patch(body, options)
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
  params: Parameters<(typeof client.auth)['api-key']>[0],
  options?: {
    mutation?: Omit<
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.ephemeral.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.auth.ephemeral.post>[0]
          options?: Parameters<typeof client.auth.ephemeral.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.get_JWT.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.get_JWT.post>[0]
          options?: Parameters<typeof client.auth.get_JWT.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.token.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.token.post>[0]
          options?: Parameters<typeof client.auth.token.post>[1]
        },
        TOnMutateResult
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

export function getConnectionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connections.get>>['error'], null>,
>(options?: Parameters<typeof client.connections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionsQueryKey>
  >({
    queryKey: getConnectionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.connections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConnections<
  TData = Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConnections<
  TData = Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.connections.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.connections.post>[0]
          options?: Parameters<typeof client.connections.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.connections>[0],
) {
  return ['connections', '/connections/{connection_id}', params] as const
}

export function getConnectionsConnectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: Parameters<ReturnType<typeof client.connections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionsConnectionIdQueryKey>
  >({
    queryKey: getConnectionsConnectionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .connections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.connections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsConnectionIdQueryKey>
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
      ...getConnectionsConnectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectionsConnectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsConnectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConnectionsConnectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.connections>[0]) {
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
      const { data, error } = await client.connections(params).delete(body, options)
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
  params: Parameters<typeof client.connections>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.connections>[0]) {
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
      const { data, error } = await client.connections(params).patch(body, options)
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
  params: Parameters<typeof client.connections>[0],
  options?: {
    mutation?: Omit<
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

export function getDataRetentionSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.data_retention_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data_retention_settings.get>>['error'], null>,
>(options?: Parameters<typeof client.data_retention_settings.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.data_retention_settings.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataRetentionSettingsQueryKey>
  >({
    queryKey: getDataRetentionSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data_retention_settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.data_retention_settings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataRetentionSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.data_retention_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDataRetentionSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDataRetentionSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.data_retention_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data_retention_settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.data_retention_settings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataRetentionSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.data_retention_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDataRetentionSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDataRetentionSettingsLevelIdQueryKey(
  params: Parameters<typeof client.data_retention_settings>[0],
  params2: Parameters<ReturnType<typeof client.data_retention_settings>>[0],
) {
  return [
    'data_retention_settings',
    '/data_retention_settings/{level}/{id}',
    params,
    params2,
  ] as const
}

export function getDataRetentionSettingsLevelIdQueryOptions<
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
  params: Parameters<typeof client.data_retention_settings>[0],
  params2: Parameters<ReturnType<typeof client.data_retention_settings>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.data_retention_settings>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.data_retention_settings>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataRetentionSettingsLevelIdQueryKey>
  >({
    queryKey: getDataRetentionSettingsLevelIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .data_retention_settings(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.data_retention_settings>[0],
  params2: Parameters<ReturnType<typeof client.data_retention_settings>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.data_retention_settings>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataRetentionSettingsLevelIdQueryKey>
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
      ...getDataRetentionSettingsLevelIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataRetentionSettingsLevelId<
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
  params: Parameters<typeof client.data_retention_settings>[0],
  params2: Parameters<ReturnType<typeof client.data_retention_settings>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.data_retention_settings>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataRetentionSettingsLevelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.data_retention_settings>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDataRetentionSettingsLevelIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.data_retention_settings>[0],
  params2: Parameters<ReturnType<typeof client.data_retention_settings>>[0],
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
        .data_retention_settings(params)(params2)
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
  params: Parameters<typeof client.data_retention_settings>[0],
  params2: Parameters<ReturnType<typeof client.data_retention_settings>>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.data_retention_settings>[0],
  params2: Parameters<ReturnType<typeof client.data_retention_settings>>[0],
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
        .data_retention_settings(params)(params2)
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
  params: Parameters<typeof client.data_retention_settings>[0],
  params2: Parameters<ReturnType<typeof client.data_retention_settings>>[0],
  options?: {
    mutation?: Omit<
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.documents.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.documents.post>[0]
          options?: Parameters<typeof client.documents.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.documents.enrich.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.documents.enrich.post>[0]
          options?: Parameters<typeof client.documents.enrich.post>[1]
        },
        TOnMutateResult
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
>(params: Parameters<typeof client.documents.file_query>[0]) {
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
      const { data, error } = await client.documents.file_query(params).post(body, options)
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
  params: Parameters<typeof client.documents.file_query>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.documents.query>[0]) {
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
      const { data, error } = await client.documents.query(params).post(body, options)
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
  params: Parameters<typeof client.documents.query>[0],
  options?: {
    mutation?: Omit<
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

export function getDocumentsDocumentIdQueryKey(params: Parameters<typeof client.documents>[0]) {
  return ['documents', '/documents/{document_id}', params] as const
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
  return ['documents', '/documents/{document_id}', 'DELETE'] as const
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

export function getPostDocumentsDocumentIdCompareVersionsMutationKey() {
  return ['documents', '/documents/{document_id}/compare_versions', 'POST'] as const
}

export function getPostDocumentsDocumentIdCompareVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['compare_versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.documents>[0]) {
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
      const { data, error } = await client.documents(params).compare_versions.post(body, options)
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
  params: Parameters<typeof client.documents>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.documents>[0],
) {
  return ['documents', '/documents/{document_id}/custom_output', params] as const
}

export function getDocumentsDocumentIdCustomOutputQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['custom_output']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['custom_output']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: Parameters<ReturnType<typeof client.documents>['custom_output']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['custom_output']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsDocumentIdCustomOutputQueryKey>
  >({
    queryKey: getDocumentsDocumentIdCustomOutputQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .documents(params)
        .custom_output.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.documents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['custom_output']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentIdCustomOutputQueryKey>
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
      ...getDocumentsDocumentIdCustomOutputQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDocumentsDocumentIdCustomOutput<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['custom_output']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['custom_output']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['custom_output']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentIdCustomOutputQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['custom_output']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDocumentsDocumentIdCustomOutputQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.documents>[0]) {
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
      const { data, error } = await client.documents(params).feedback.post(body, options)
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
  params: Parameters<typeof client.documents>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.documents>[0],
  options?: Parameters<ReturnType<typeof client.documents>['last_version']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['documents', '/documents/{document_id}/last_version', params, keyArgs] as const
}

export function getDocumentsDocumentIdLastVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['last_version']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['last_version']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: Parameters<ReturnType<typeof client.documents>['last_version']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['last_version']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsDocumentIdLastVersionQueryKey>
  >({
    queryKey: getDocumentsDocumentIdLastVersionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .documents(params)
        .last_version.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.documents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['last_version']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentIdLastVersionQueryKey>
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
      ...getDocumentsDocumentIdLastVersionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDocumentsDocumentIdLastVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['last_version']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['last_version']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['last_version']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentIdLastVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['last_version']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDocumentsDocumentIdLastVersionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDocumentsDocumentIdOriginalFileQueryKey(
  params: Parameters<typeof client.documents>[0],
) {
  return ['documents', '/documents/{document_id}/original_file', params] as const
}

export function getDocumentsDocumentIdOriginalFileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['original_file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['original_file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: Parameters<ReturnType<typeof client.documents>['original_file']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['original_file']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsDocumentIdOriginalFileQueryKey>
  >({
    queryKey: getDocumentsDocumentIdOriginalFileQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .documents(params)
        .original_file.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.documents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['original_file']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentIdOriginalFileQueryKey>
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
      ...getDocumentsDocumentIdOriginalFileQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDocumentsDocumentIdOriginalFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['original_file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['original_file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['original_file']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentIdOriginalFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['original_file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDocumentsDocumentIdOriginalFileQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDocumentsDocumentIdPagePageRangeQueryKey(
  params: Parameters<typeof client.documents>[0],
  params2: Parameters<ReturnType<typeof client.documents>['page']>[0],
) {
  return ['documents', '/documents/{document_id}/page/{page_range}', params, params2] as const
}

export function getDocumentsDocumentIdPagePageRangeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.documents>['page']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.documents>['page']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  params2: Parameters<ReturnType<typeof client.documents>['page']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.documents>['page']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.documents>['page']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsDocumentIdPagePageRangeQueryKey>
  >({
    queryKey: getDocumentsDocumentIdPagePageRangeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .documents(params)
        .page(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.documents>[0],
  params2: Parameters<ReturnType<typeof client.documents>['page']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.documents>['page']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentIdPagePageRangeQueryKey>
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
      ...getDocumentsDocumentIdPagePageRangeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDocumentsDocumentIdPagePageRange<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.documents>['page']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.documents>['page']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  params2: Parameters<ReturnType<typeof client.documents>['page']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.documents>['page']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentIdPagePageRangeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.documents>['page']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDocumentsDocumentIdPagePageRangeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDocumentsDocumentIdPageThumbnailPageRangeQueryKey(
  params: Parameters<typeof client.documents>[0],
  params2: Parameters<ReturnType<typeof client.documents>['page_thumbnail']>[0],
) {
  return [
    'documents',
    '/documents/{document_id}/page_thumbnail/{page_range}',
    params,
    params2,
  ] as const
}

export function getDocumentsDocumentIdPageThumbnailPageRangeQueryOptions<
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
  params: Parameters<typeof client.documents>[0],
  params2: Parameters<ReturnType<typeof client.documents>['page_thumbnail']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.documents>['page_thumbnail']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.documents>['page_thumbnail']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsDocumentIdPageThumbnailPageRangeQueryKey>
  >({
    queryKey: getDocumentsDocumentIdPageThumbnailPageRangeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .documents(params)
        .page_thumbnail(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.documents>[0],
  params2: Parameters<ReturnType<typeof client.documents>['page_thumbnail']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.documents>['page_thumbnail']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentIdPageThumbnailPageRangeQueryKey>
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
      ...getDocumentsDocumentIdPageThumbnailPageRangeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDocumentsDocumentIdPageThumbnailPageRange<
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
  params: Parameters<typeof client.documents>[0],
  params2: Parameters<ReturnType<typeof client.documents>['page_thumbnail']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.documents>['page_thumbnail']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentIdPageThumbnailPageRangeQueryKey>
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
  return useSuspenseQuery(
    {
      ...getDocumentsDocumentIdPageThumbnailPageRangeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.documents>[0]) {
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
        .documents(params)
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
  params: Parameters<typeof client.documents>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.documents>[0]) {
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
      const { data, error } = await client.documents(params).reprocess.post(body, options)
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
  params: Parameters<typeof client.documents>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.documents>[0],
  params2: Parameters<ReturnType<typeof client.documents>['reverse']>[0],
) {
  return ['documents', '/documents/{document_id}/reverse/{page_range}', params, params2] as const
}

export function getDocumentsDocumentIdReversePageRangeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.documents>['reverse']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.documents>['reverse']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  params2: Parameters<ReturnType<typeof client.documents>['reverse']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.documents>['reverse']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.documents>['reverse']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsDocumentIdReversePageRangeQueryKey>
  >({
    queryKey: getDocumentsDocumentIdReversePageRangeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .documents(params)
        .reverse(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.documents>[0],
  params2: Parameters<ReturnType<typeof client.documents>['reverse']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.documents>['reverse']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentIdReversePageRangeQueryKey>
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
      ...getDocumentsDocumentIdReversePageRangeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDocumentsDocumentIdReversePageRange<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.documents>['reverse']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.documents>['reverse']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  params2: Parameters<ReturnType<typeof client.documents>['reverse']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.documents>['reverse']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentIdReversePageRangeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.documents>['reverse']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDocumentsDocumentIdReversePageRangeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.documents>[0]) {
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
      const { data, error } = await client.documents(params).status_data.post(body, options)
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
  params: Parameters<typeof client.documents>[0],
  options?: {
    mutation?: Omit<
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

export function getDocumentsDocumentIdTextQueryKey(params: Parameters<typeof client.documents>[0]) {
  return ['documents', '/documents/{document_id}/text', params] as const
}

export function getDocumentsDocumentIdTextQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['text']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['text']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: Parameters<ReturnType<typeof client.documents>['text']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['text']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsDocumentIdTextQueryKey>
  >({
    queryKey: getDocumentsDocumentIdTextQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .documents(params)
        .text.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.documents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['text']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentIdTextQueryKey>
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
      ...getDocumentsDocumentIdTextQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDocumentsDocumentIdText<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['text']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['text']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['text']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentIdTextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['text']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDocumentsDocumentIdTextQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDocumentsDocumentIdWorkflowQueryKey(
  params: Parameters<typeof client.documents>[0],
) {
  return ['documents', '/documents/{document_id}/workflow', params] as const
}

export function getDocumentsDocumentIdWorkflowQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['workflow']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['workflow']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: Parameters<ReturnType<typeof client.documents>['workflow']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['workflow']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsDocumentIdWorkflowQueryKey>
  >({
    queryKey: getDocumentsDocumentIdWorkflowQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .documents(params)
        .workflow.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.documents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['workflow']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentIdWorkflowQueryKey>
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
      ...getDocumentsDocumentIdWorkflowQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDocumentsDocumentIdWorkflow<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['workflow']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['workflow']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['workflow']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentIdWorkflowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['workflow']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDocumentsDocumentIdWorkflowQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.documents>[0]) {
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
      const { data, error } = await client.documents(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocumentsInboxId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.documents>[0]) {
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
      const { data, error } = await client.documents(params).copy_inbox.patch(body, options)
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
  params: Parameters<typeof client.documents>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.documents>[0]) {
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
      const { data, error } = await client.documents(params).move_inbox.patch(body, options)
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
  params: Parameters<typeof client.documents>[0],
  options?: {
    mutation?: Omit<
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

export function getFormatsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.formats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.formats.get>>['error'], null>,
>(options?: Parameters<typeof client.formats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.formats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFormatsQueryKey>
  >({
    queryKey: getFormatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.formats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFormats<
  TData = Extract<Awaited<ReturnType<typeof client.formats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.formats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.formats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFormatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.formats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFormatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFormats<
  TData = Extract<Awaited<ReturnType<typeof client.formats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.formats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.formats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFormatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.formats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFormatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.formats.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.formats.post>[0]
          options?: Parameters<typeof client.formats.post>[1]
        },
        TOnMutateResult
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

export function getFormatsDocumentTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.formats.document_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.formats.document_types.get>>['error'], null>,
>(options?: Parameters<typeof client.formats.document_types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.formats.document_types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFormatsDocumentTypesQueryKey>
  >({
    queryKey: getFormatsDocumentTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.formats.document_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.formats.document_types.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatsDocumentTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.formats.document_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFormatsDocumentTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFormatsDocumentTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.formats.document_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.formats.document_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.formats.document_types.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatsDocumentTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.formats.document_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFormatsDocumentTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFormatsFormatIdQueryKey(params: Parameters<typeof client.formats>[0]) {
  return ['formats', '/formats/{format_id}', params] as const
}

export function getFormatsFormatIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.formats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.formats>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.formats>[0],
  options?: Parameters<ReturnType<typeof client.formats>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.formats>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFormatsFormatIdQueryKey>
  >({
    queryKey: getFormatsFormatIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .formats(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFormatsFormatId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.formats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.formats>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.formats>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.formats>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatsFormatIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.formats>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFormatsFormatIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFormatsFormatId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.formats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.formats>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.formats>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.formats>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatsFormatIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.formats>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFormatsFormatIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteFormatsFormatIdMutationKey() {
  return ['formats', '/formats/{format_id}', 'DELETE'] as const
}

export function getDeleteFormatsFormatIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.formats>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.formats>[0]) {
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
      const { data, error } = await client.formats(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFormatsFormatId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.formats>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.formats>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.formats>[0]) {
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
      const { data, error } = await client.formats(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFormatsFormatId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.formats>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.formats>[0],
  options?: {
    mutation?: Omit<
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

export function getFormatsScopeTagFieldsQueryKey(params: Parameters<typeof client.formats>[0]) {
  return ['formats', '/formats/{scope}/tag_fields', params] as const
}

export function getFormatsScopeTagFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.formats>['tag_fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.formats>['tag_fields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.formats>[0],
  options?: Parameters<ReturnType<typeof client.formats>['tag_fields']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.formats>['tag_fields']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatsScopeTagFieldsQueryKey>
  >({
    queryKey: getFormatsScopeTagFieldsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .formats(params)
        .tag_fields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.formats>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.formats>['tag_fields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatsScopeTagFieldsQueryKey>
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
      ...getFormatsScopeTagFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatsScopeTagFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.formats>['tag_fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.formats>['tag_fields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.formats>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.formats>['tag_fields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatsScopeTagFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.formats>['tag_fields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormatsScopeTagFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInboxesQueryKey() {
  return ['inboxes', '/inboxes'] as const
}

export function getInboxesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.inboxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inboxes.get>>['error'], null>,
>(options?: Parameters<typeof client.inboxes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.inboxes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInboxesQueryKey>
  >({
    queryKey: getInboxesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.inboxes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInboxes<
  TData = Extract<Awaited<ReturnType<typeof client.inboxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inboxes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.inboxes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inboxes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInboxesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInboxes<
  TData = Extract<Awaited<ReturnType<typeof client.inboxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inboxes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.inboxes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inboxes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInboxesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.inboxes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.inboxes.post>[0]
          options?: Parameters<typeof client.inboxes.post>[1]
        },
        TOnMutateResult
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

export function getInboxesInboxIdQueryKey(params: Parameters<typeof client.inboxes>[0]) {
  return ['inboxes', '/inboxes/{inbox_id}', params] as const
}

export function getInboxesInboxIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inboxes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.inboxes>[0],
  options?: Parameters<ReturnType<typeof client.inboxes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.inboxes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInboxesInboxIdQueryKey>
  >({
    queryKey: getInboxesInboxIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .inboxes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInboxesInboxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inboxes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inboxes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesInboxIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inboxes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInboxesInboxIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInboxesInboxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inboxes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inboxes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesInboxIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inboxes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInboxesInboxIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteInboxesInboxIdMutationKey() {
  return ['inboxes', '/inboxes/{inbox_id}', 'DELETE'] as const
}

export function getDeleteInboxesInboxIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inboxes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.inboxes>[0]) {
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
      const { data, error } = await client.inboxes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInboxesInboxId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inboxes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.inboxes>[0]) {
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
      const { data, error } = await client.inboxes(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchInboxesInboxId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inboxes>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.inboxes>[0],
) {
  return ['inboxes', '/inboxes/{inbox_id}/document_versions', params] as const
}

export function getInboxesInboxIdDocumentVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['document_versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['document_versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inboxes>[0],
  options?: Parameters<ReturnType<typeof client.inboxes>['document_versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.inboxes>['document_versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInboxesInboxIdDocumentVersionsQueryKey>
  >({
    queryKey: getInboxesInboxIdDocumentVersionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .inboxes(params)
        .document_versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inboxes>['document_versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesInboxIdDocumentVersionsQueryKey>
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
      ...getInboxesInboxIdDocumentVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInboxesInboxIdDocumentVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['document_versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['document_versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inboxes>['document_versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesInboxIdDocumentVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inboxes>['document_versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInboxesInboxIdDocumentVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInboxesInboxIdDocumentsQueryKey(params: Parameters<typeof client.inboxes>[0]) {
  return ['inboxes', '/inboxes/{inbox_id}/documents', params] as const
}

export function getInboxesInboxIdDocumentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inboxes>[0],
  options?: Parameters<ReturnType<typeof client.inboxes>['documents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.inboxes>['documents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInboxesInboxIdDocumentsQueryKey>
  >({
    queryKey: getInboxesInboxIdDocumentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .inboxes(params)
        .documents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inboxes>['documents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesInboxIdDocumentsQueryKey>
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
      ...getInboxesInboxIdDocumentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInboxesInboxIdDocuments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inboxes>['documents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesInboxIdDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inboxes>['documents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInboxesInboxIdDocumentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.inboxes>[0]) {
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
      const { data, error } = await client.inboxes(params).documents.delete(body, options)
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
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.inboxes>[0],
  options?: Parameters<ReturnType<typeof client.inboxes>['paginated']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inboxes', '/inboxes/{inbox_id}/paginated', params, keyArgs] as const
}

export function getInboxesInboxIdPaginatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['paginated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['paginated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inboxes>[0],
  options?: Parameters<ReturnType<typeof client.inboxes>['paginated']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.inboxes>['paginated']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInboxesInboxIdPaginatedQueryKey>
  >({
    queryKey: getInboxesInboxIdPaginatedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .inboxes(params)
        .paginated.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inboxes>['paginated']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesInboxIdPaginatedQueryKey>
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
      ...getInboxesInboxIdPaginatedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInboxesInboxIdPaginated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['paginated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inboxes>['paginated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inboxes>['paginated']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboxesInboxIdPaginatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inboxes>['paginated']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInboxesInboxIdPaginatedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.inboxes>[0]) {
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
      const { data, error } = await client.inboxes(params).reprocess.post(body, options)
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
  params: Parameters<typeof client.inboxes>[0],
  options?: {
    mutation?: Omit<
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

export function getIntegrationsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.get>>['error'], null>,
>(options?: Parameters<typeof client.integrations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsIndexQueryKey>
  >({
    queryKey: getIntegrationsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.integrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIntegrationsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIntegrationsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIntegrationsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIntegrationsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.integrations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.integrations.post>[0]
          options?: Parameters<typeof client.integrations.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.integrations>[0],
) {
  return ['integrations', '/integrations/{integration_id}', params] as const
}

export function getIntegrationsIntegrationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  options?: Parameters<ReturnType<typeof client.integrations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsIntegrationIdQueryKey>
  >({
    queryKey: getIntegrationsIntegrationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .integrations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.integrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsIntegrationIdQueryKey>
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
      ...getIntegrationsIntegrationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIntegrationsIntegrationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsIntegrationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.integrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIntegrationsIntegrationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.integrations>[0]) {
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
      const { data, error } = await client.integrations(params).delete(body, options)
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
  params: Parameters<typeof client.integrations>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.integrations>[0]) {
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
      const { data, error } = await client.integrations(params).patch(body, options)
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
  params: Parameters<typeof client.integrations>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.integrations>[0],
  options: Parameters<ReturnType<typeof client.integrations>['activate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['integrations', '/integrations/{integration_id}/activate', params, keyArgs] as const
}

export function getIntegrationsIntegrationIdActivateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['activate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['activate']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  options: Parameters<ReturnType<typeof client.integrations>['activate']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.integrations>['activate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsIntegrationIdActivateQueryKey>
  >({
    queryKey: getIntegrationsIntegrationIdActivateQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .integrations(params)
        .activate.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.integrations>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.integrations>['activate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsIntegrationIdActivateQueryKey>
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
      ...getIntegrationsIntegrationIdActivateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIntegrationsIntegrationIdActivate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['activate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['activate']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.integrations>['activate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsIntegrationIdActivateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.integrations>['activate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getIntegrationsIntegrationIdActivateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPredictorSettingsQueryKey() {
  return ['predictor_settings', '/predictor_settings'] as const
}

export function getPredictorSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.predictor_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.predictor_settings.get>>['error'], null>,
>(options?: Parameters<typeof client.predictor_settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.predictor_settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPredictorSettingsQueryKey>
  >({
    queryKey: getPredictorSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.predictor_settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.predictor_settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPredictorSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.predictor_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPredictorSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePredictorSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.predictor_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.predictor_settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.predictor_settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPredictorSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.predictor_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPredictorSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPredictorSettingsScopeQueryKey(
  params: Parameters<typeof client.predictor_settings>[0],
) {
  return ['predictor_settings', '/predictor_settings/{scope}', params] as const
}

export function getPredictorSettingsScopeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.predictor_settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.predictor_settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.predictor_settings>[0],
  options?: Parameters<ReturnType<typeof client.predictor_settings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.predictor_settings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPredictorSettingsScopeQueryKey>
  >({
    queryKey: getPredictorSettingsScopeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .predictor_settings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.predictor_settings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.predictor_settings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPredictorSettingsScopeQueryKey>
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
      ...getPredictorSettingsScopeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePredictorSettingsScope<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.predictor_settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.predictor_settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.predictor_settings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.predictor_settings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPredictorSettingsScopeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.predictor_settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPredictorSettingsScopeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.predictor_settings>[0]) {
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
      const { data, error } = await client.predictor_settings(params).delete(body, options)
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
  params: Parameters<typeof client.predictor_settings>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.predictor_settings>[0]) {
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
      const { data, error } = await client.predictor_settings(params).patch(body, options)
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
  params: Parameters<typeof client.predictor_settings>[0],
  options?: {
    mutation?: Omit<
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

export function getProjectsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(options?: Parameters<typeof client.projects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsQueryKey>
  >({
    queryKey: getProjectsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProjects<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjects<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.projects.post>[0]
          options?: Parameters<typeof client.projects.post>[1]
        },
        TOnMutateResult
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

export function getProjectsProjectIdQueryKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{project_id}', params] as const
}

export function getProjectsProjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdQueryKey>
  >({
    queryKey: getProjectsProjectIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsProjectIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsProjectIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.projects>[0]) {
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
      const { data, error } = await client.projects(params).delete(body, options)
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
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.projects>[0]) {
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
      const { data, error } = await client.projects(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchProjectsProjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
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

export function getReportsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.get>>['error'], null>,
>(options?: Parameters<typeof client.reports.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportsQueryKey>
  >({
    queryKey: getReportsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReports<
  TData = Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReports<
  TData = Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.reports.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.reports.post>[0]
          options?: Parameters<typeof client.reports.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.reports.generate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.reports.generate.post>[0]
          options?: Parameters<typeof client.reports.generate.post>[1]
        },
        TOnMutateResult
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

export function getReportsReportIdQueryKey(params: Parameters<typeof client.reports>[0]) {
  return ['reports', '/reports/{report_id}', params] as const
}

export function getReportsReportIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.reports>[0],
  options?: Parameters<ReturnType<typeof client.reports>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportsReportIdQueryKey>
  >({
    queryKey: getReportsReportIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .reports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useReportsReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.reports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportsReportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReportsReportIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReportsReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.reports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportsReportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReportsReportIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteReportsReportIdMutationKey() {
  return ['reports', '/reports/{report_id}', 'DELETE'] as const
}

export function getDeleteReportsReportIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.reports>[0]) {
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
      const { data, error } = await client.reports(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteReportsReportId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.reports>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.reports>[0]) {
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
      const { data, error } = await client.reports(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchReportsReportId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.reports>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.reports>[0]) {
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
      const { data, error } = await client.reports(params).generate.post(body, options)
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
  params: Parameters<typeof client.reports>[0],
  options?: {
    mutation?: Omit<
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
    queryKey: getRolesQueryKey(),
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

export function getRolesRoleIdQueryKey(params: Parameters<typeof client.roles>[0]) {
  return ['roles', '/roles/{role_id}', params] as const
}

export function getRolesRoleIdQueryOptions<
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
    ReturnType<typeof getRolesRoleIdQueryKey>
  >({
    queryKey: getRolesRoleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .roles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRolesRoleId<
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
        ReturnType<typeof getRolesRoleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRolesRoleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRolesRoleId<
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
        ReturnType<typeof getRolesRoleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRolesRoleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteRolesRoleIdMutationKey() {
  return ['roles', '/roles/{role_id}', 'DELETE'] as const
}

export function getDeleteRolesRoleIdMutationOptions<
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
    mutationKey: getDeleteRolesRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roles(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRolesRoleId<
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
    mutationKey: getPatchRolesRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roles(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRolesRoleId<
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

export function getRuleConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.rule_config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rule_config.get>>['error'], null>,
>(options?: Parameters<typeof client.rule_config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rule_config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRuleConfigQueryKey>
  >({
    queryKey: getRuleConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rule_config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRuleConfig<
  TData = Extract<Awaited<ReturnType<typeof client.rule_config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rule_config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rule_config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRuleConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rule_config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRuleConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRuleConfig<
  TData = Extract<Awaited<ReturnType<typeof client.rule_config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rule_config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rule_config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRuleConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rule_config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRuleConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.rule_config.rule_entity>[0]) {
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
      const { data, error } = await client.rule_config.rule_entity(params).post(body, options)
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
  params: Parameters<typeof client.rule_config.rule_entity>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.rule_config.where_to_search>[0]) {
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
      const { data, error } = await client.rule_config.where_to_search(params).post(body, options)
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
  params: Parameters<typeof client.rule_config.where_to_search>[0],
  options?: {
    mutation?: Omit<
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

export function getRuleConfigScopeQueryKey(params: Parameters<typeof client.rule_config>[0]) {
  return ['rule_config', '/rule_config/{scope}', params] as const
}

export function getRuleConfigScopeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rule_config>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rule_config>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rule_config>[0],
  options?: Parameters<ReturnType<typeof client.rule_config>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rule_config>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRuleConfigScopeQueryKey>
  >({
    queryKey: getRuleConfigScopeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .rule_config(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rule_config>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rule_config>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRuleConfigScopeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rule_config>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRuleConfigScopeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRuleConfigScope<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rule_config>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rule_config>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rule_config>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rule_config>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRuleConfigScopeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rule_config>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRuleConfigScopeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.rule_config>[0]) {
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
      const { data, error } = await client.rule_config(params).delete(body, options)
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
  params: Parameters<typeof client.rule_config>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.rule_config>[0]) {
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
      const { data, error } = await client.rule_config(params).patch(body, options)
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
  params: Parameters<typeof client.rule_config>[0],
  options?: {
    mutation?: Omit<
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

export function getSamplingSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sampling_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sampling_settings.get>>['error'], null>,
>(options?: Parameters<typeof client.sampling_settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sampling_settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSamplingSettingsQueryKey>
  >({
    queryKey: getSamplingSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sampling_settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sampling_settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSamplingSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sampling_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSamplingSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSamplingSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.sampling_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sampling_settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sampling_settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSamplingSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sampling_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSamplingSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSamplingSettingsScopeQueryKey(
  params: Parameters<typeof client.sampling_settings>[0],
) {
  return ['sampling_settings', '/sampling_settings/{scope}', params] as const
}

export function getSamplingSettingsScopeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sampling_settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sampling_settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sampling_settings>[0],
  options?: Parameters<ReturnType<typeof client.sampling_settings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sampling_settings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSamplingSettingsScopeQueryKey>
  >({
    queryKey: getSamplingSettingsScopeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sampling_settings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.sampling_settings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sampling_settings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSamplingSettingsScopeQueryKey>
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
      ...getSamplingSettingsScopeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSamplingSettingsScope<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sampling_settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sampling_settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sampling_settings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sampling_settings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSamplingSettingsScopeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sampling_settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSamplingSettingsScopeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.sampling_settings>[0]) {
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
      const { data, error } = await client.sampling_settings(params).delete(body, options)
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
  params: Parameters<typeof client.sampling_settings>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.sampling_settings>[0]) {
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
      const { data, error } = await client.sampling_settings(params).patch(body, options)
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
  params: Parameters<typeof client.sampling_settings>[0],
  options?: {
    mutation?: Omit<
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

export function getSettingsDashboardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.dashboard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.dashboard.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.dashboard.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.dashboard.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsDashboardQueryKey>
  >({
    queryKey: getSettingsDashboardQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.dashboard.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.dashboard.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsDashboardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.dashboard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsDashboardQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsDashboard<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.dashboard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.dashboard.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.dashboard.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsDashboardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.dashboard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsDashboardQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getSettingsReviewQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.settings.review.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.review.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.review.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.review.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsReviewQueryKey>
  >({
    queryKey: getSettingsReviewQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.review.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsReview<
  TData = Extract<Awaited<ReturnType<typeof client.settings.review.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.review.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.review.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsReviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.review.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsReviewQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsReview<
  TData = Extract<Awaited<ReturnType<typeof client.settings.review.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.review.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.review.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsReviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.review.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsReviewQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.settings.review.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.settings.review.patch>[0]
          options?: Parameters<typeof client.settings.review.patch>[1]
        },
        TOnMutateResult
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

export function getSsoConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sso.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sso.config.get>>['error'], null>,
>(options?: Parameters<typeof client.sso.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sso.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSsoConfigQueryKey>
  >({
    queryKey: getSsoConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sso.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSsoConfig<
  TData = Extract<Awaited<ReturnType<typeof client.sso.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sso.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sso.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSsoConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sso.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSsoConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSsoConfig<
  TData = Extract<Awaited<ReturnType<typeof client.sso.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sso.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sso.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSsoConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sso.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSsoConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sso.config.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sso.config.post>[0]
          options?: Parameters<typeof client.sso.config.post>[1]
        },
        TOnMutateResult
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
>(params: Parameters<typeof client.sso.config>[0]) {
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
      const { data, error } = await client.sso.config(params).delete(body, options)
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
  params: Parameters<typeof client.sso.config>[0],
  options?: {
    mutation?: Omit<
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sso.login.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sso.login.post>[0]
          options?: Parameters<typeof client.sso.login.post>[1]
        },
        TOnMutateResult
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

export function getStatsUsageQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stats.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.usage.get>>['error'], null>,
>(options: Parameters<typeof client.stats.usage.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stats.usage.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsUsageQueryKey>
  >({
    queryKey: getStatsUsageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.usage.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatsUsage<
  TData = Extract<Awaited<ReturnType<typeof client.stats.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.usage.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.usage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stats.usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStatsUsageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsUsage<
  TData = Extract<Awaited<ReturnType<typeof client.stats.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.usage.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.usage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stats.usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStatsUsageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatsInboxIdQueryKey(
  params: Parameters<typeof client.stats>[0],
  options?: Parameters<ReturnType<typeof client.stats>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/{inbox_id}', params, keyArgs] as const
}

export function getStatsInboxIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stats>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stats>[0],
  options?: Parameters<ReturnType<typeof client.stats>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.stats>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsInboxIdQueryKey>
  >({
    queryKey: getStatsInboxIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .stats(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatsInboxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stats>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stats>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stats>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsInboxIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stats>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsInboxIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsInboxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stats>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stats>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stats>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsInboxIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stats>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsInboxIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatsInboxIdAutomationBlockersQueryKey(
  params: Parameters<typeof client.stats>[0],
  options?: Parameters<ReturnType<typeof client.stats>['automation_blockers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/{inbox_id}/automation_blockers', params, keyArgs] as const
}

export function getStatsInboxIdAutomationBlockersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stats>['automation_blockers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stats>['automation_blockers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats>[0],
  options?: Parameters<ReturnType<typeof client.stats>['automation_blockers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stats>['automation_blockers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsInboxIdAutomationBlockersQueryKey>
  >({
    queryKey: getStatsInboxIdAutomationBlockersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .stats(params)
        .automation_blockers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.stats>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stats>['automation_blockers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsInboxIdAutomationBlockersQueryKey>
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
      ...getStatsInboxIdAutomationBlockersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsInboxIdAutomationBlockers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stats>['automation_blockers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stats>['automation_blockers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stats>['automation_blockers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsInboxIdAutomationBlockersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stats>['automation_blockers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsInboxIdAutomationBlockersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.stats>[0]) {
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
      const { data, error } = await client.stats(params).blue_dots.post(body, options)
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
  params: Parameters<typeof client.stats>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.stats>[0],
  options?: Parameters<ReturnType<typeof client.stats>['evaluated_versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/{inbox_id}/evaluated_versions', params, keyArgs] as const
}

export function getStatsInboxIdEvaluatedVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stats>['evaluated_versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stats>['evaluated_versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats>[0],
  options?: Parameters<ReturnType<typeof client.stats>['evaluated_versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stats>['evaluated_versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsInboxIdEvaluatedVersionsQueryKey>
  >({
    queryKey: getStatsInboxIdEvaluatedVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .stats(params)
        .evaluated_versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.stats>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stats>['evaluated_versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsInboxIdEvaluatedVersionsQueryKey>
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
      ...getStatsInboxIdEvaluatedVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsInboxIdEvaluatedVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stats>['evaluated_versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stats>['evaluated_versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stats>['evaluated_versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsInboxIdEvaluatedVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stats>['evaluated_versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsInboxIdEvaluatedVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsInboxIdProcessingQueryKey(
  params: Parameters<typeof client.stats>[0],
  options?: Parameters<ReturnType<typeof client.stats>['processing']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/{inbox_id}/processing', params, keyArgs] as const
}

export function getStatsInboxIdProcessingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stats>['processing']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stats>['processing']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats>[0],
  options?: Parameters<ReturnType<typeof client.stats>['processing']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stats>['processing']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsInboxIdProcessingQueryKey>
  >({
    queryKey: getStatsInboxIdProcessingQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .stats(params)
        .processing.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.stats>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stats>['processing']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsInboxIdProcessingQueryKey>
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
      ...getStatsInboxIdProcessingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatsInboxIdProcessing<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stats>['processing']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stats>['processing']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stats>['processing']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsInboxIdProcessingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stats>['processing']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatsInboxIdProcessingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsInboxIdVolumeQueryKey(
  params: Parameters<typeof client.stats>[0],
  options?: Parameters<ReturnType<typeof client.stats>['volume']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/{inbox_id}/volume', params, keyArgs] as const
}

export function getStatsInboxIdVolumeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stats>['volume']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stats>['volume']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats>[0],
  options?: Parameters<ReturnType<typeof client.stats>['volume']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stats>['volume']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsInboxIdVolumeQueryKey>
  >({
    queryKey: getStatsInboxIdVolumeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .stats(params)
        .volume.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.stats>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stats>['volume']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsInboxIdVolumeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stats>['volume']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsInboxIdVolumeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsInboxIdVolume<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stats>['volume']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stats>['volume']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stats>['volume']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsInboxIdVolumeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stats>['volume']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsInboxIdVolumeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatsScopeAccuracyQueryKey(
  params: Parameters<typeof client.stats>[0],
  options?: Parameters<ReturnType<typeof client.stats>['accuracy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/{scope}/accuracy', params, keyArgs] as const
}

export function getStatsScopeAccuracyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stats>['accuracy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stats>['accuracy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats>[0],
  options?: Parameters<ReturnType<typeof client.stats>['accuracy']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stats>['accuracy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsScopeAccuracyQueryKey>
  >({
    queryKey: getStatsScopeAccuracyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .stats(params)
        .accuracy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.stats>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stats>['accuracy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsScopeAccuracyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stats>['accuracy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsScopeAccuracyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsScopeAccuracy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stats>['accuracy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stats>['accuracy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stats>['accuracy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsScopeAccuracyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stats>['accuracy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsScopeAccuracyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatsScopeStpQueryKey(
  params: Parameters<typeof client.stats>[0],
  options?: Parameters<ReturnType<typeof client.stats>['stp']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/{scope}/stp', params, keyArgs] as const
}

export function getStatsScopeStpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stats>['stp']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stats>['stp']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats>[0],
  options?: Parameters<ReturnType<typeof client.stats>['stp']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stats>['stp']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsScopeStpQueryKey>
  >({
    queryKey: getStatsScopeStpQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .stats(params)
        .stp.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.stats>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stats>['stp']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsScopeStpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stats>['stp']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsScopeStpQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsScopeStp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stats>['stp']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stats>['stp']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stats>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stats>['stp']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsScopeStpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stats>['stp']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsScopeStpQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStyleCustomCssQueryKey() {
  return ['style', '/style/custom.css'] as const
}

export function getStyleCustomCssQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.style)['custom.css']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.style)['custom.css']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.style)['custom.css']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.style)['custom.css']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStyleCustomCssQueryKey>
  >({
    queryKey: getStyleCustomCssQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.style['custom.css'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.style)['custom.css']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStyleCustomCssQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.style)['custom.css']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStyleCustomCssQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStyleCustomCss<
  TData = Extract<
    Awaited<ReturnType<(typeof client.style)['custom.css']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.style)['custom.css']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.style)['custom.css']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStyleCustomCssQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.style)['custom.css']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStyleCustomCssQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getStyleLogoPngQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.style)['logo.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.style)['logo.png']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.style)['logo.png']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.style)['logo.png']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStyleLogoPngQueryKey>
  >({
    queryKey: getStyleLogoPngQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.style['logo.png'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.style)['logo.png']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStyleLogoPngQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.style)['logo.png']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStyleLogoPngQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStyleLogoPng<
  TData = Extract<
    Awaited<ReturnType<(typeof client.style)['logo.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.style)['logo.png']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.style)['logo.png']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStyleLogoPngQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.style)['logo.png']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStyleLogoPngQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tenant.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.tenant.delete>[0]
          options?: Parameters<typeof client.tenant.delete>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tenant.activate.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tenant.activate.patch>[0]
          options?: Parameters<typeof client.tenant.activate.patch>[1]
        },
        TOnMutateResult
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

export function getThresholdSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.threshold_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.threshold_settings.get>>['error'], null>,
>(options?: Parameters<typeof client.threshold_settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.threshold_settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getThresholdSettingsQueryKey>
  >({
    queryKey: getThresholdSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.threshold_settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.threshold_settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getThresholdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.threshold_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getThresholdSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseThresholdSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.threshold_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.threshold_settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.threshold_settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getThresholdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.threshold_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getThresholdSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getThresholdSettingsScopeQueryKey(
  params: Parameters<typeof client.threshold_settings>[0],
  options?: Parameters<ReturnType<typeof client.threshold_settings>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['threshold_settings', '/threshold_settings/{scope}', params, keyArgs] as const
}

export function getThresholdSettingsScopeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.threshold_settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.threshold_settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.threshold_settings>[0],
  options?: Parameters<ReturnType<typeof client.threshold_settings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.threshold_settings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThresholdSettingsScopeQueryKey>
  >({
    queryKey: getThresholdSettingsScopeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .threshold_settings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.threshold_settings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.threshold_settings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThresholdSettingsScopeQueryKey>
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
      ...getThresholdSettingsScopeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseThresholdSettingsScope<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.threshold_settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.threshold_settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.threshold_settings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.threshold_settings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThresholdSettingsScopeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.threshold_settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getThresholdSettingsScopeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.threshold_settings>[0]) {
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
      const { data, error } = await client.threshold_settings(params).delete(body, options)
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
  params: Parameters<typeof client.threshold_settings>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.threshold_settings>[0]) {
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
      const { data, error } = await client.threshold_settings(params).patch(body, options)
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
  params: Parameters<typeof client.threshold_settings>[0],
  options?: {
    mutation?: Omit<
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
    queryKey: getUsersQueryKey(),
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

export function getUsersMeQueryKey() {
  return ['users', '/users/me'] as const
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
    queryKey: getUsersMeQueryKey(),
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

export function getUsersUserIdQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user_id}', params] as const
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
  return ['users', '/users/{user_id}', 'DELETE'] as const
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
  return ['users', '/users/{user_id}', 'PATCH'] as const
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
