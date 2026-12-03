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

export function getApiV1SettingsPublicQueryKey(
  options?: Parameters<(typeof client.api.v1)['settings.public']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/settings.public', keyArgs] as const
}

export function getApiV1SettingsPublicQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['settings.public']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['settings.public']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1)['settings.public']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['settings.public']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SettingsPublicQueryKey>
  >({
    queryKey: getApiV1SettingsPublicQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['settings.public'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SettingsPublic<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['settings.public']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['settings.public']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['settings.public']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SettingsPublicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['settings.public']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1SettingsPublicQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1SettingsPublic<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['settings.public']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['settings.public']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['settings.public']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SettingsPublicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['settings.public']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1SettingsPublicQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1SettingsOauthQueryKey() {
  return ['api', '/api/v1/settings.oauth'] as const
}

export function getApiV1SettingsOauthQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['settings.oauth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['settings.oauth']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1)['settings.oauth']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['settings.oauth']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SettingsOauthQueryKey>
  >({
    queryKey: getApiV1SettingsOauthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['settings.oauth'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SettingsOauth<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['settings.oauth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['settings.oauth']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['settings.oauth']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SettingsOauthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['settings.oauth']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1SettingsOauthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1SettingsOauth<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['settings.oauth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['settings.oauth']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['settings.oauth']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SettingsOauthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['settings.oauth']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1SettingsOauthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1SettingsQueryKey(
  options: Parameters<typeof client.api.v1.settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/settings', keyArgs] as const
}

export function getApiV1SettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.settings.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SettingsQueryKey>
  >({
    queryKey: getApiV1SettingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.settings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Settings<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.settings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1SettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Settings<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.settings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1SettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1SettingsMutationKey() {
  return ['api', '/api/v1/settings', 'POST'] as const
}

export function getPostApiV1SettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.settings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.settings.post>[0]
      options: Parameters<typeof client.api.v1.settings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Settings<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.settings.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.settings.post>[0]
          options: Parameters<typeof client.api.v1.settings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1SettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1SettingsAddCustomOAuthMutationKey() {
  return ['api', '/api/v1/settings.addCustomOAuth', 'POST'] as const
}

export function getPostApiV1SettingsAddCustomOAuthMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['settings.addCustomOAuth']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['settings.addCustomOAuth']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['settings.addCustomOAuth']['post']>[0]
      options: Parameters<(typeof client.api.v1)['settings.addCustomOAuth']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SettingsAddCustomOAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['settings.addCustomOAuth'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SettingsAddCustomOAuth<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['settings.addCustomOAuth']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['settings.addCustomOAuth']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['settings.addCustomOAuth']['post']>[0]
          options: Parameters<(typeof client.api.v1)['settings.addCustomOAuth']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1SettingsAddCustomOAuthMutationOptions<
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

export function getPostApiV1SettingsRemoveCustomOAuthMutationKey() {
  return ['api', '/api/v1/settings.removeCustomOAuth', 'POST'] as const
}

export function getPostApiV1SettingsRemoveCustomOAuthMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['settings.removeCustomOAuth']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['settings.removeCustomOAuth']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['settings.removeCustomOAuth']['post']>[0]
      options: Parameters<(typeof client.api.v1)['settings.removeCustomOAuth']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SettingsRemoveCustomOAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['settings.removeCustomOAuth'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SettingsRemoveCustomOAuth<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['settings.removeCustomOAuth']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['settings.removeCustomOAuth']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['settings.removeCustomOAuth']['post']>[0]
          options: Parameters<(typeof client.api.v1)['settings.removeCustomOAuth']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1SettingsRemoveCustomOAuthMutationOptions<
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

export function getPostApiV1SettingsRefreshOAuthServicesMutationKey() {
  return ['api', '/api/v1/settings.refreshOAuthServices', 'POST'] as const
}

export function getPostApiV1SettingsRefreshOAuthServicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['settings.refreshOAuthServices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['settings.refreshOAuthServices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.v1)['settings.refreshOAuthServices']['post']>[0]
      options: Parameters<(typeof client.api.v1)['settings.refreshOAuthServices']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SettingsRefreshOAuthServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['settings.refreshOAuthServices'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SettingsRefreshOAuthServices<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['settings.refreshOAuthServices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['settings.refreshOAuthServices']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.api.v1)['settings.refreshOAuthServices']['post']>[0]
          options: Parameters<(typeof client.api.v1)['settings.refreshOAuthServices']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1SettingsRefreshOAuthServicesMutationOptions<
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

export function getApiV1SettingsIdQueryKey(params: Parameters<typeof client.api.v1.settings>[0]) {
  return ['api', '/api/v1/settings/{_id}', params] as const
}

export function getApiV1SettingsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.settings>[0],
  options: Parameters<ReturnType<typeof client.api.v1.settings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.settings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SettingsIdQueryKey>
  >({
    queryKey: getApiV1SettingsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .settings(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SettingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.settings>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.settings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SettingsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1SettingsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1SettingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.settings>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.settings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SettingsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1SettingsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1SettingsIdMutationKey() {
  return ['api', '/api/v1/settings/{_id}', 'POST'] as const
}

export function getPostApiV1SettingsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.settings>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.settings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.settings>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.settings>['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.settings>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SettingsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.settings(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SettingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.settings>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.settings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.settings>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.settings>['post']>[0]
          options: Parameters<ReturnType<typeof client.api.v1.settings>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1SettingsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1SetupWizardParametersQueryKey() {
  return ['api', '/api/v1/setupWizard.parameters'] as const
}

export function getApiV1SetupWizardParametersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['setupWizard.parameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['setupWizard.parameters']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1)['setupWizard.parameters']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['setupWizard.parameters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SetupWizardParametersQueryKey>
  >({
    queryKey: getApiV1SetupWizardParametersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['setupWizard.parameters'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SetupWizardParameters<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['setupWizard.parameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['setupWizard.parameters']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['setupWizard.parameters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SetupWizardParametersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['setupWizard.parameters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1SetupWizardParametersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1SetupWizardParameters<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['setupWizard.parameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['setupWizard.parameters']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['setupWizard.parameters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SetupWizardParametersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['setupWizard.parameters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1SetupWizardParametersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1ServiceConfigurationsQueryKey() {
  return ['api', '/api/v1/service.configurations'] as const
}

export function getApiV1ServiceConfigurationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['service.configurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['service.configurations']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1)['service.configurations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['service.configurations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ServiceConfigurationsQueryKey>
  >({
    queryKey: getApiV1ServiceConfigurationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['service.configurations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ServiceConfigurations<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['service.configurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['service.configurations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['service.configurations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ServiceConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['service.configurations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ServiceConfigurationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1ServiceConfigurations<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['service.configurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['service.configurations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['service.configurations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ServiceConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['service.configurations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ServiceConfigurationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1CloudConnectWorkspaceMutationKey() {
  return ['api', '/api/v1/cloud.connectWorkspace', 'POST'] as const
}

export function getPostApiV1CloudConnectWorkspaceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['cloud.connectWorkspace']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['cloud.connectWorkspace']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['cloud.connectWorkspace']['post']>[0]
      options: Parameters<(typeof client.api.v1)['cloud.connectWorkspace']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CloudConnectWorkspaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['cloud.connectWorkspace'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CloudConnectWorkspace<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['cloud.connectWorkspace']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['cloud.connectWorkspace']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['cloud.connectWorkspace']['post']>[0]
          options: Parameters<(typeof client.api.v1)['cloud.connectWorkspace']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1CloudConnectWorkspaceMutationOptions<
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

export function getPostApiV1CloudManualRegisterMutationKey() {
  return ['api', '/api/v1/cloud.manualRegister', 'POST'] as const
}

export function getPostApiV1CloudManualRegisterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['cloud.manualRegister']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['cloud.manualRegister']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['cloud.manualRegister']['post']>[0]
      options: Parameters<(typeof client.api.v1)['cloud.manualRegister']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CloudManualRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['cloud.manualRegister'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CloudManualRegister<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['cloud.manualRegister']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['cloud.manualRegister']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['cloud.manualRegister']['post']>[0]
          options: Parameters<(typeof client.api.v1)['cloud.manualRegister']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1CloudManualRegisterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1CloudRegistrationStatusQueryKey() {
  return ['api', '/api/v1/cloud.registrationStatus'] as const
}

export function getApiV1CloudRegistrationStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['cloud.registrationStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['cloud.registrationStatus']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['cloud.registrationStatus']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['cloud.registrationStatus']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CloudRegistrationStatusQueryKey>
  >({
    queryKey: getApiV1CloudRegistrationStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['cloud.registrationStatus'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CloudRegistrationStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['cloud.registrationStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['cloud.registrationStatus']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['cloud.registrationStatus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CloudRegistrationStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['cloud.registrationStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1CloudRegistrationStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CloudRegistrationStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['cloud.registrationStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['cloud.registrationStatus']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['cloud.registrationStatus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CloudRegistrationStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['cloud.registrationStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1CloudRegistrationStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1CloudWorkspaceRegisterDataQueryKey() {
  return ['api', '/api/v1/cloud.workspaceRegisterData'] as const
}

export function getApiV1CloudWorkspaceRegisterDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['cloud.workspaceRegisterData']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['cloud.workspaceRegisterData']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['cloud.workspaceRegisterData']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['cloud.workspaceRegisterData']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CloudWorkspaceRegisterDataQueryKey>
  >({
    queryKey: getApiV1CloudWorkspaceRegisterDataQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['cloud.workspaceRegisterData'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CloudWorkspaceRegisterData<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['cloud.workspaceRegisterData']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['cloud.workspaceRegisterData']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['cloud.workspaceRegisterData']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CloudWorkspaceRegisterDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['cloud.workspaceRegisterData']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1CloudWorkspaceRegisterDataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CloudWorkspaceRegisterData<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['cloud.workspaceRegisterData']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['cloud.workspaceRegisterData']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['cloud.workspaceRegisterData']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CloudWorkspaceRegisterDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['cloud.workspaceRegisterData']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1CloudWorkspaceRegisterDataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1DnsResolveTxtMutationKey() {
  return ['api', '/api/v1/dns.resolve.txt', 'POST'] as const
}

export function getPostApiV1DnsResolveTxtMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['dns.resolve.txt']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['dns.resolve.txt']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.v1)['dns.resolve.txt']['post']>[0]
      options: Parameters<(typeof client.api.v1)['dns.resolve.txt']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DnsResolveTxtMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['dns.resolve.txt'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1DnsResolveTxt<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['dns.resolve.txt']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['dns.resolve.txt']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.api.v1)['dns.resolve.txt']['post']>[0]
          options: Parameters<(typeof client.api.v1)['dns.resolve.txt']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1DnsResolveTxtMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1DnsResolveSrvMutationKey() {
  return ['api', '/api/v1/dns.resolve.srv', 'POST'] as const
}

export function getPostApiV1DnsResolveSrvMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['dns.resolve.srv']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['dns.resolve.srv']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.v1)['dns.resolve.srv']['post']>[0]
      options: Parameters<(typeof client.api.v1)['dns.resolve.srv']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DnsResolveSrvMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['dns.resolve.srv'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1DnsResolveSrv<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['dns.resolve.srv']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['dns.resolve.srv']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.api.v1)['dns.resolve.srv']['post']>[0]
          options: Parameters<(typeof client.api.v1)['dns.resolve.srv']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1DnsResolveSrvMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1E2eFetchMyKeysQueryKey() {
  return ['api', '/api/v1/e2e.fetchMyKeys'] as const
}

export function getApiV1E2eFetchMyKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.fetchMyKeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.fetchMyKeys']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['e2e.fetchMyKeys']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['e2e.fetchMyKeys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1E2eFetchMyKeysQueryKey>
  >({
    queryKey: getApiV1E2eFetchMyKeysQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['e2e.fetchMyKeys'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1E2eFetchMyKeys<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.fetchMyKeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.fetchMyKeys']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['e2e.fetchMyKeys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1E2eFetchMyKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['e2e.fetchMyKeys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1E2eFetchMyKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1E2eFetchMyKeys<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.fetchMyKeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.fetchMyKeys']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['e2e.fetchMyKeys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1E2eFetchMyKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['e2e.fetchMyKeys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1E2eFetchMyKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1E2eGetUsersOfRoomWithoutKeyQueryKey(
  options: Parameters<(typeof client.api.v1)['e2e.getUsersOfRoomWithoutKey']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/e2e.getUsersOfRoomWithoutKey', keyArgs] as const
}

export function getApiV1E2eGetUsersOfRoomWithoutKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.getUsersOfRoomWithoutKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.getUsersOfRoomWithoutKey']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['e2e.getUsersOfRoomWithoutKey']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['e2e.getUsersOfRoomWithoutKey']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1E2eGetUsersOfRoomWithoutKeyQueryKey>
  >({
    queryKey: getApiV1E2eGetUsersOfRoomWithoutKeyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['e2e.getUsersOfRoomWithoutKey'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1E2eGetUsersOfRoomWithoutKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.getUsersOfRoomWithoutKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.getUsersOfRoomWithoutKey']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['e2e.getUsersOfRoomWithoutKey']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1E2eGetUsersOfRoomWithoutKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['e2e.getUsersOfRoomWithoutKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1E2eGetUsersOfRoomWithoutKeyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1E2eGetUsersOfRoomWithoutKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.getUsersOfRoomWithoutKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.getUsersOfRoomWithoutKey']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['e2e.getUsersOfRoomWithoutKey']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1E2eGetUsersOfRoomWithoutKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['e2e.getUsersOfRoomWithoutKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1E2eGetUsersOfRoomWithoutKeyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1E2eSetRoomKeyIDMutationKey() {
  return ['api', '/api/v1/e2e.setRoomKeyID', 'POST'] as const
}

export function getPostApiV1E2eSetRoomKeyIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.setRoomKeyID']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['e2e.setRoomKeyID']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['e2e.setRoomKeyID']['post']>[0]
      options: Parameters<(typeof client.api.v1)['e2e.setRoomKeyID']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1E2eSetRoomKeyIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['e2e.setRoomKeyID'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1E2eSetRoomKeyID<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.setRoomKeyID']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['e2e.setRoomKeyID']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['e2e.setRoomKeyID']['post']>[0]
          options: Parameters<(typeof client.api.v1)['e2e.setRoomKeyID']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1E2eSetRoomKeyIDMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1E2eSetUserPublicAndPrivateKeysMutationKey() {
  return ['api', '/api/v1/e2e.setUserPublicAndPrivateKeys', 'POST'] as const
}

export function getPostApiV1E2eSetUserPublicAndPrivateKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.setUserPublicAndPrivateKeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['e2e.setUserPublicAndPrivateKeys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['e2e.setUserPublicAndPrivateKeys']['post']>[0]
      options: Parameters<(typeof client.api.v1)['e2e.setUserPublicAndPrivateKeys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1E2eSetUserPublicAndPrivateKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['e2e.setUserPublicAndPrivateKeys'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1E2eSetUserPublicAndPrivateKeys<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.setUserPublicAndPrivateKeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['e2e.setUserPublicAndPrivateKeys']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['e2e.setUserPublicAndPrivateKeys']['post']>[0]
          options: Parameters<(typeof client.api.v1)['e2e.setUserPublicAndPrivateKeys']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1E2eSetUserPublicAndPrivateKeysMutationOptions<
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

export function getPostApiV1E2eUpdateGroupKeyMutationKey() {
  return ['api', '/api/v1/e2e.updateGroupKey', 'POST'] as const
}

export function getPostApiV1E2eUpdateGroupKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.updateGroupKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['e2e.updateGroupKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['e2e.updateGroupKey']['post']>[0]
      options: Parameters<(typeof client.api.v1)['e2e.updateGroupKey']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1E2eUpdateGroupKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['e2e.updateGroupKey'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1E2eUpdateGroupKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.updateGroupKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['e2e.updateGroupKey']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['e2e.updateGroupKey']['post']>[0]
          options: Parameters<(typeof client.api.v1)['e2e.updateGroupKey']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1E2eUpdateGroupKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1E2eRequestSubscriptionKeysMutationKey() {
  return ['api', '/api/v1/e2e.requestSubscriptionKeys', 'POST'] as const
}

export function getPostApiV1E2eRequestSubscriptionKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.requestSubscriptionKeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['e2e.requestSubscriptionKeys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.v1)['e2e.requestSubscriptionKeys']['post']>[0]
      options: Parameters<(typeof client.api.v1)['e2e.requestSubscriptionKeys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1E2eRequestSubscriptionKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['e2e.requestSubscriptionKeys'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1E2eRequestSubscriptionKeys<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.requestSubscriptionKeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['e2e.requestSubscriptionKeys']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.api.v1)['e2e.requestSubscriptionKeys']['post']>[0]
          options: Parameters<(typeof client.api.v1)['e2e.requestSubscriptionKeys']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1E2eRequestSubscriptionKeysMutationOptions<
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

export function getPostApiV1E2eAcceptSuggestedGroupKeyMutationKey() {
  return ['api', '/api/v1/e2e.acceptSuggestedGroupKey', 'POST'] as const
}

export function getPostApiV1E2eAcceptSuggestedGroupKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.acceptSuggestedGroupKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['e2e.acceptSuggestedGroupKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['e2e.acceptSuggestedGroupKey']['post']>[0]
      options: Parameters<(typeof client.api.v1)['e2e.acceptSuggestedGroupKey']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1E2eAcceptSuggestedGroupKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['e2e.acceptSuggestedGroupKey'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1E2eAcceptSuggestedGroupKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.acceptSuggestedGroupKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['e2e.acceptSuggestedGroupKey']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['e2e.acceptSuggestedGroupKey']['post']>[0]
          options: Parameters<(typeof client.api.v1)['e2e.acceptSuggestedGroupKey']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1E2eAcceptSuggestedGroupKeyMutationOptions<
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

export function getPostApiV1E2eRejectSuggestedGroupKeyMutationKey() {
  return ['api', '/api/v1/e2e.rejectSuggestedGroupKey', 'POST'] as const
}

export function getPostApiV1E2eRejectSuggestedGroupKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.rejectSuggestedGroupKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['e2e.rejectSuggestedGroupKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['e2e.rejectSuggestedGroupKey']['post']>[0]
      options: Parameters<(typeof client.api.v1)['e2e.rejectSuggestedGroupKey']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1E2eRejectSuggestedGroupKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['e2e.rejectSuggestedGroupKey'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1E2eRejectSuggestedGroupKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.rejectSuggestedGroupKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['e2e.rejectSuggestedGroupKey']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['e2e.rejectSuggestedGroupKey']['post']>[0]
          options: Parameters<(typeof client.api.v1)['e2e.rejectSuggestedGroupKey']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1E2eRejectSuggestedGroupKeyMutationOptions<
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

export function getApiV1E2eFetchUsersWaitingForGroupKeyQueryKey(
  options: Parameters<(typeof client.api.v1)['e2e.fetchUsersWaitingForGroupKey']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/e2e.fetchUsersWaitingForGroupKey', keyArgs] as const
}

export function getApiV1E2eFetchUsersWaitingForGroupKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.fetchUsersWaitingForGroupKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.fetchUsersWaitingForGroupKey']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['e2e.fetchUsersWaitingForGroupKey']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['e2e.fetchUsersWaitingForGroupKey']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1E2eFetchUsersWaitingForGroupKeyQueryKey>
  >({
    queryKey: getApiV1E2eFetchUsersWaitingForGroupKeyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['e2e.fetchUsersWaitingForGroupKey'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1E2eFetchUsersWaitingForGroupKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.fetchUsersWaitingForGroupKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.fetchUsersWaitingForGroupKey']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['e2e.fetchUsersWaitingForGroupKey']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1E2eFetchUsersWaitingForGroupKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['e2e.fetchUsersWaitingForGroupKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1E2eFetchUsersWaitingForGroupKeyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1E2eFetchUsersWaitingForGroupKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.fetchUsersWaitingForGroupKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.fetchUsersWaitingForGroupKey']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['e2e.fetchUsersWaitingForGroupKey']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1E2eFetchUsersWaitingForGroupKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['e2e.fetchUsersWaitingForGroupKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1E2eFetchUsersWaitingForGroupKeyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1E2eProvideUsersSuggestedGroupKeysMutationKey() {
  return ['api', '/api/v1/e2e.provideUsersSuggestedGroupKeys', 'POST'] as const
}

export function getPostApiV1E2eProvideUsersSuggestedGroupKeysMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['e2e.provideUsersSuggestedGroupKeys']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['e2e.provideUsersSuggestedGroupKeys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['e2e.provideUsersSuggestedGroupKeys']['post']>[0]
      options: Parameters<(typeof client.api.v1)['e2e.provideUsersSuggestedGroupKeys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1E2eProvideUsersSuggestedGroupKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['e2e.provideUsersSuggestedGroupKeys'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1E2eProvideUsersSuggestedGroupKeys<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['e2e.provideUsersSuggestedGroupKeys']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['e2e.provideUsersSuggestedGroupKeys']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['e2e.provideUsersSuggestedGroupKeys']['post']>[0]
          options: Parameters<
            (typeof client.api.v1)['e2e.provideUsersSuggestedGroupKeys']['post']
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
  const mutationDefaults = getPostApiV1E2eProvideUsersSuggestedGroupKeysMutationOptions<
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

export function getPostApiV1E2eResetRoomKeyMutationKey() {
  return ['api', '/api/v1/e2e.resetRoomKey', 'POST'] as const
}

export function getPostApiV1E2eResetRoomKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.resetRoomKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['e2e.resetRoomKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['e2e.resetRoomKey']['post']>[0]
      options: Parameters<(typeof client.api.v1)['e2e.resetRoomKey']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1E2eResetRoomKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['e2e.resetRoomKey'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1E2eResetRoomKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['e2e.resetRoomKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['e2e.resetRoomKey']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['e2e.resetRoomKey']['post']>[0]
          options: Parameters<(typeof client.api.v1)['e2e.resetRoomKey']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1E2eResetRoomKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1UploadImportFileMutationKey() {
  return ['api', '/api/v1/uploadImportFile', 'POST'] as const
}

export function getPostApiV1UploadImportFileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.uploadImportFile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.uploadImportFile.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.uploadImportFile.post>[0]
      options: Parameters<typeof client.api.v1.uploadImportFile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UploadImportFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.uploadImportFile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UploadImportFile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.uploadImportFile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.uploadImportFile.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.uploadImportFile.post>[0]
          options: Parameters<typeof client.api.v1.uploadImportFile.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1UploadImportFileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1DownloadPublicImportFileMutationKey() {
  return ['api', '/api/v1/downloadPublicImportFile', 'POST'] as const
}

export function getPostApiV1DownloadPublicImportFileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.downloadPublicImportFile.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.downloadPublicImportFile.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.downloadPublicImportFile.post>[0]
      options: Parameters<typeof client.api.v1.downloadPublicImportFile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DownloadPublicImportFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.downloadPublicImportFile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1DownloadPublicImportFile<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.downloadPublicImportFile.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.downloadPublicImportFile.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.downloadPublicImportFile.post>[0]
          options: Parameters<typeof client.api.v1.downloadPublicImportFile.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1DownloadPublicImportFileMutationOptions<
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

export function getPostApiV1StartImportMutationKey() {
  return ['api', '/api/v1/startImport', 'POST'] as const
}

export function getPostApiV1StartImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.startImport.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.startImport.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.startImport.post>[0]
      options: Parameters<typeof client.api.v1.startImport.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1StartImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.startImport.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1StartImport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.startImport.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.startImport.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.startImport.post>[0]
          options: Parameters<typeof client.api.v1.startImport.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1StartImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1GetImportFileDataQueryKey() {
  return ['api', '/api/v1/getImportFileData'] as const
}

export function getApiV1GetImportFileDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.getImportFileData.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.getImportFileData.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.getImportFileData.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.getImportFileData.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1GetImportFileDataQueryKey>
  >({
    queryKey: getApiV1GetImportFileDataQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.getImportFileData.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1GetImportFileData<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.getImportFileData.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.getImportFileData.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.getImportFileData.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1GetImportFileDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.getImportFileData.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1GetImportFileDataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1GetImportFileData<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.getImportFileData.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.getImportFileData.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.getImportFileData.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1GetImportFileDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.getImportFileData.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1GetImportFileDataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1GetImportProgressQueryKey() {
  return ['api', '/api/v1/getImportProgress'] as const
}

export function getApiV1GetImportProgressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.getImportProgress.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.getImportProgress.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.getImportProgress.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.getImportProgress.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1GetImportProgressQueryKey>
  >({
    queryKey: getApiV1GetImportProgressQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.getImportProgress.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1GetImportProgress<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.getImportProgress.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.getImportProgress.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.getImportProgress.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1GetImportProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.getImportProgress.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1GetImportProgressQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1GetImportProgress<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.getImportProgress.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.getImportProgress.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.getImportProgress.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1GetImportProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.getImportProgress.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1GetImportProgressQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1GetLatestImportOperationsQueryKey() {
  return ['api', '/api/v1/getLatestImportOperations'] as const
}

export function getApiV1GetLatestImportOperationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.getLatestImportOperations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.getLatestImportOperations.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.getLatestImportOperations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.getLatestImportOperations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1GetLatestImportOperationsQueryKey>
  >({
    queryKey: getApiV1GetLatestImportOperationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.getLatestImportOperations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1GetLatestImportOperations<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.getLatestImportOperations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.getLatestImportOperations.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.getLatestImportOperations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1GetLatestImportOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.getLatestImportOperations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1GetLatestImportOperationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1GetLatestImportOperations<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.getLatestImportOperations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.getLatestImportOperations.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.getLatestImportOperations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1GetLatestImportOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.getLatestImportOperations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1GetLatestImportOperationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1DownloadPendingFilesMutationKey() {
  return ['api', '/api/v1/downloadPendingFiles', 'POST'] as const
}

export function getPostApiV1DownloadPendingFilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.downloadPendingFiles.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.downloadPendingFiles.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.downloadPendingFiles.post>[0]
      options: Parameters<typeof client.api.v1.downloadPendingFiles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DownloadPendingFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.downloadPendingFiles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1DownloadPendingFiles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.downloadPendingFiles.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.downloadPendingFiles.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v1.downloadPendingFiles.post>[0]
          options: Parameters<typeof client.api.v1.downloadPendingFiles.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1DownloadPendingFilesMutationOptions<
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

export function getPostApiV1DownloadPendingAvatarsMutationKey() {
  return ['api', '/api/v1/downloadPendingAvatars', 'POST'] as const
}

export function getPostApiV1DownloadPendingAvatarsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.downloadPendingAvatars.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.downloadPendingAvatars.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.downloadPendingAvatars.post>[0]
      options: Parameters<typeof client.api.v1.downloadPendingAvatars.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DownloadPendingAvatarsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.downloadPendingAvatars.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1DownloadPendingAvatars<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.downloadPendingAvatars.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.downloadPendingAvatars.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v1.downloadPendingAvatars.post>[0]
          options: Parameters<typeof client.api.v1.downloadPendingAvatars.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1DownloadPendingAvatarsMutationOptions<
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

export function getApiV1GetCurrentImportOperationQueryKey() {
  return ['api', '/api/v1/getCurrentImportOperation'] as const
}

export function getApiV1GetCurrentImportOperationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.getCurrentImportOperation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.getCurrentImportOperation.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.getCurrentImportOperation.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.getCurrentImportOperation.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1GetCurrentImportOperationQueryKey>
  >({
    queryKey: getApiV1GetCurrentImportOperationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.getCurrentImportOperation.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1GetCurrentImportOperation<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.getCurrentImportOperation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.getCurrentImportOperation.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.getCurrentImportOperation.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1GetCurrentImportOperationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.getCurrentImportOperation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1GetCurrentImportOperationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1GetCurrentImportOperation<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.getCurrentImportOperation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.getCurrentImportOperation.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.getCurrentImportOperation.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1GetCurrentImportOperationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.getCurrentImportOperation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1GetCurrentImportOperationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1ImportersListQueryKey() {
  return ['api', '/api/v1/importers.list'] as const
}

export function getApiV1ImportersListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['importers.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['importers.list']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['importers.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['importers.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ImportersListQueryKey>
  >({
    queryKey: getApiV1ImportersListQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['importers.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ImportersList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['importers.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['importers.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['importers.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ImportersListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['importers.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1ImportersListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1ImportersList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['importers.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['importers.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['importers.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ImportersListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['importers.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1ImportersListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1ImportNewMutationKey() {
  return ['api', '/api/v1/import.new', 'POST'] as const
}

export function getPostApiV1ImportNewMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['import.new']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['import.new']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.v1)['import.new']['post']>[0]
      options: Parameters<(typeof client.api.v1)['import.new']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ImportNewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['import.new'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ImportNew<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['import.new']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['import.new']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.api.v1)['import.new']['post']>[0]
          options: Parameters<(typeof client.api.v1)['import.new']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ImportNewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ImportAddUsersMutationKey() {
  return ['api', '/api/v1/import.addUsers', 'POST'] as const
}

export function getPostApiV1ImportAddUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['import.addUsers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['import.addUsers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['import.addUsers']['post']>[0]
      options: Parameters<(typeof client.api.v1)['import.addUsers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ImportAddUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['import.addUsers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ImportAddUsers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['import.addUsers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['import.addUsers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['import.addUsers']['post']>[0]
          options: Parameters<(typeof client.api.v1)['import.addUsers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ImportAddUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ImportRunMutationKey() {
  return ['api', '/api/v1/import.run', 'POST'] as const
}

export function getPostApiV1ImportRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['import.run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['import.run']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.v1)['import.run']['post']>[0]
      options: Parameters<(typeof client.api.v1)['import.run']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ImportRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['import.run'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ImportRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['import.run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['import.run']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.api.v1)['import.run']['post']>[0]
          options: Parameters<(typeof client.api.v1)['import.run']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ImportRunMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ImportStatusQueryKey() {
  return ['api', '/api/v1/import.status'] as const
}

export function getApiV1ImportStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['import.status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['import.status']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['import.status']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['import.status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ImportStatusQueryKey>
  >({
    queryKey: getApiV1ImportStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['import.status'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ImportStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['import.status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['import.status']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['import.status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ImportStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['import.status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1ImportStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1ImportStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['import.status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['import.status']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['import.status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ImportStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['import.status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1ImportStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1ImportClearMutationKey() {
  return ['api', '/api/v1/import.clear', 'POST'] as const
}

export function getPostApiV1ImportClearMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['import.clear']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['import.clear']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.v1)['import.clear']['post']>[0]
      options: Parameters<(typeof client.api.v1)['import.clear']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ImportClearMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['import.clear'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ImportClear<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['import.clear']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['import.clear']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.api.v1)['import.clear']['post']>[0]
          options: Parameters<(typeof client.api.v1)['import.clear']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ImportClearMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1InstancesGetQueryKey() {
  return ['api', '/api/v1/instances.get'] as const
}

export function getApiV1InstancesGetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['instances.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['instances.get']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['instances.get']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['instances.get']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1InstancesGetQueryKey>
  >({
    queryKey: getApiV1InstancesGetQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['instances.get'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1InstancesGet<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['instances.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['instances.get']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['instances.get']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1InstancesGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['instances.get']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1InstancesGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1InstancesGet<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['instances.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['instances.get']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['instances.get']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1InstancesGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['instances.get']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1InstancesGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1ModerationReportsByUsersQueryKey(
  options: Parameters<(typeof client.api.v1)['moderation.reportsByUsers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/moderation.reportsByUsers', keyArgs] as const
}

export function getApiV1ModerationReportsByUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.reportsByUsers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.reportsByUsers']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['moderation.reportsByUsers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['moderation.reportsByUsers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ModerationReportsByUsersQueryKey>
  >({
    queryKey: getApiV1ModerationReportsByUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['moderation.reportsByUsers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ModerationReportsByUsers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.reportsByUsers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.reportsByUsers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['moderation.reportsByUsers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ModerationReportsByUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['moderation.reportsByUsers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1ModerationReportsByUsersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ModerationReportsByUsers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.reportsByUsers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.reportsByUsers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['moderation.reportsByUsers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ModerationReportsByUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['moderation.reportsByUsers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1ModerationReportsByUsersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1ModerationUserReportedMessagesQueryKey(
  options: Parameters<(typeof client.api.v1)['moderation.user.reportedMessages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/moderation.user.reportedMessages', keyArgs] as const
}

export function getApiV1ModerationUserReportedMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.user.reportedMessages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.user.reportedMessages']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['moderation.user.reportedMessages']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['moderation.user.reportedMessages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ModerationUserReportedMessagesQueryKey>
  >({
    queryKey: getApiV1ModerationUserReportedMessagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['moderation.user.reportedMessages'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ModerationUserReportedMessages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.user.reportedMessages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.user.reportedMessages']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['moderation.user.reportedMessages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ModerationUserReportedMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['moderation.user.reportedMessages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1ModerationUserReportedMessagesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ModerationUserReportedMessages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.user.reportedMessages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.user.reportedMessages']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['moderation.user.reportedMessages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ModerationUserReportedMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['moderation.user.reportedMessages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1ModerationUserReportedMessagesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1ModerationReportsQueryKey(
  options: Parameters<(typeof client.api.v1)['moderation.reports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/moderation.reports', keyArgs] as const
}

export function getApiV1ModerationReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.reports']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['moderation.reports']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['moderation.reports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ModerationReportsQueryKey>
  >({
    queryKey: getApiV1ModerationReportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['moderation.reports'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ModerationReports<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.reports']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['moderation.reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ModerationReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['moderation.reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1ModerationReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1ModerationReports<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.reports']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['moderation.reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ModerationReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['moderation.reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1ModerationReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1ModerationReportInfoQueryKey(
  options: Parameters<(typeof client.api.v1)['moderation.reportInfo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/moderation.reportInfo', keyArgs] as const
}

export function getApiV1ModerationReportInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.reportInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.reportInfo']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['moderation.reportInfo']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['moderation.reportInfo']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ModerationReportInfoQueryKey>
  >({
    queryKey: getApiV1ModerationReportInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['moderation.reportInfo'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ModerationReportInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.reportInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.reportInfo']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['moderation.reportInfo']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ModerationReportInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['moderation.reportInfo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1ModerationReportInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1ModerationReportInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.reportInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.reportInfo']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['moderation.reportInfo']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ModerationReportInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['moderation.reportInfo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1ModerationReportInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1ModerationDismissReportsMutationKey() {
  return ['api', '/api/v1/moderation.dismissReports', 'POST'] as const
}

export function getPostApiV1ModerationDismissReportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.dismissReports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['moderation.dismissReports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['moderation.dismissReports']['post']>[0]
      options: Parameters<(typeof client.api.v1)['moderation.dismissReports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ModerationDismissReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['moderation.dismissReports'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ModerationDismissReports<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.dismissReports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['moderation.dismissReports']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['moderation.dismissReports']['post']>[0]
          options: Parameters<(typeof client.api.v1)['moderation.dismissReports']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ModerationDismissReportsMutationOptions<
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

export function getPostApiV1ModerationUserDeleteReportedMessagesMutationKey() {
  return ['api', '/api/v1/moderation.user.deleteReportedMessages', 'POST'] as const
}

export function getPostApiV1ModerationUserDeleteReportedMessagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['moderation.user.deleteReportedMessages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['moderation.user.deleteReportedMessages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['moderation.user.deleteReportedMessages']['post']>[0]
      options: Parameters<
        (typeof client.api.v1)['moderation.user.deleteReportedMessages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ModerationUserDeleteReportedMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['moderation.user.deleteReportedMessages'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ModerationUserDeleteReportedMessages<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['moderation.user.deleteReportedMessages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.v1)['moderation.user.deleteReportedMessages']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.api.v1)['moderation.user.deleteReportedMessages']['post']
          >[0]
          options: Parameters<
            (typeof client.api.v1)['moderation.user.deleteReportedMessages']['post']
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
  const mutationDefaults = getPostApiV1ModerationUserDeleteReportedMessagesMutationOptions<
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

export function getPostApiV1ModerationDismissUserReportsMutationKey() {
  return ['api', '/api/v1/moderation.dismissUserReports', 'POST'] as const
}

export function getPostApiV1ModerationDismissUserReportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.dismissUserReports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['moderation.dismissUserReports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['moderation.dismissUserReports']['post']>[0]
      options: Parameters<(typeof client.api.v1)['moderation.dismissUserReports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ModerationDismissUserReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['moderation.dismissUserReports'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ModerationDismissUserReports<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.dismissUserReports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['moderation.dismissUserReports']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['moderation.dismissUserReports']['post']>[0]
          options: Parameters<(typeof client.api.v1)['moderation.dismissUserReports']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ModerationDismissUserReportsMutationOptions<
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

export function getApiV1ModerationUserReportsByUserIdQueryKey(
  options: Parameters<(typeof client.api.v1)['moderation.user.reportsByUserId']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/moderation.user.reportsByUserId', keyArgs] as const
}

export function getApiV1ModerationUserReportsByUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.user.reportsByUserId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.user.reportsByUserId']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['moderation.user.reportsByUserId']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['moderation.user.reportsByUserId']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ModerationUserReportsByUserIdQueryKey>
  >({
    queryKey: getApiV1ModerationUserReportsByUserIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['moderation.user.reportsByUserId'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ModerationUserReportsByUserId<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.user.reportsByUserId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.user.reportsByUserId']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['moderation.user.reportsByUserId']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ModerationUserReportsByUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['moderation.user.reportsByUserId']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1ModerationUserReportsByUserIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ModerationUserReportsByUserId<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.user.reportsByUserId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.user.reportsByUserId']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['moderation.user.reportsByUserId']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ModerationUserReportsByUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['moderation.user.reportsByUserId']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1ModerationUserReportsByUserIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1ModerationUserReportsQueryKey() {
  return ['api', '/api/v1/moderation.userReports'] as const
}

export function getApiV1ModerationUserReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.userReports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.userReports']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['moderation.userReports']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['moderation.userReports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ModerationUserReportsQueryKey>
  >({
    queryKey: getApiV1ModerationUserReportsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['moderation.userReports'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ModerationUserReports<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.userReports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.userReports']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['moderation.userReports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ModerationUserReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['moderation.userReports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1ModerationUserReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1ModerationUserReports<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.userReports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.userReports']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['moderation.userReports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ModerationUserReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['moderation.userReports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1ModerationUserReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1SessionsListQueryKey(
  options: Parameters<typeof client.api.v1.sessions.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/sessions/list', keyArgs] as const
}

export function getApiV1SessionsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.sessions.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sessions.list.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.sessions.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.sessions.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SessionsListQueryKey>
  >({
    queryKey: getApiV1SessionsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.sessions.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SessionsList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.sessions.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sessions.list.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.sessions.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SessionsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.sessions.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1SessionsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1SessionsList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.sessions.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sessions.list.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.sessions.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SessionsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.sessions.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1SessionsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1SessionsListAllQueryKey(
  options: Parameters<(typeof client.api.v1.sessions)['list.all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/sessions/list.all', keyArgs] as const
}

export function getApiV1SessionsListAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.sessions)['list.all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.sessions)['list.all']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1.sessions)['list.all']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.sessions)['list.all']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SessionsListAllQueryKey>
  >({
    queryKey: getApiV1SessionsListAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.sessions['list.all'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SessionsListAll<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.sessions)['list.all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.sessions)['list.all']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.sessions)['list.all']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SessionsListAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.sessions)['list.all']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1SessionsListAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1SessionsListAll<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.sessions)['list.all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.sessions)['list.all']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.sessions)['list.all']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SessionsListAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.sessions)['list.all']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1SessionsListAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1SessionsInfoQueryKey(
  options: Parameters<typeof client.api.v1.sessions.info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/sessions/info', keyArgs] as const
}

export function getApiV1SessionsInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.sessions.info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sessions.info.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.sessions.info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.sessions.info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SessionsInfoQueryKey>
  >({
    queryKey: getApiV1SessionsInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.sessions.info.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SessionsInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.sessions.info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sessions.info.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.sessions.info.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SessionsInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.sessions.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1SessionsInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1SessionsInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.sessions.info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sessions.info.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.sessions.info.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SessionsInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.sessions.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1SessionsInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1SessionsInfoAdminQueryKey(
  options: Parameters<(typeof client.api.v1.sessions)['info.admin']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/sessions/info.admin', keyArgs] as const
}

export function getApiV1SessionsInfoAdminQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.sessions)['info.admin']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.sessions)['info.admin']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1.sessions)['info.admin']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.sessions)['info.admin']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SessionsInfoAdminQueryKey>
  >({
    queryKey: getApiV1SessionsInfoAdminQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.sessions['info.admin'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SessionsInfoAdmin<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.sessions)['info.admin']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.sessions)['info.admin']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.sessions)['info.admin']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SessionsInfoAdminQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.sessions)['info.admin']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1SessionsInfoAdminQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1SessionsInfoAdmin<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.sessions)['info.admin']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.sessions)['info.admin']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.sessions)['info.admin']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SessionsInfoAdminQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1.sessions)['info.admin']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1SessionsInfoAdminQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1SessionsLogoutMeMutationKey() {
  return ['api', '/api/v1/sessions/logout.me', 'POST'] as const
}

export function getPostApiV1SessionsLogoutMeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.sessions)['logout.me']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.sessions)['logout.me']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.sessions)['logout.me']['post']>[0]
      options: Parameters<(typeof client.api.v1.sessions)['logout.me']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SessionsLogoutMeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.sessions['logout.me'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SessionsLogoutMe<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.sessions)['logout.me']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.sessions)['logout.me']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.sessions)['logout.me']['post']>[0]
          options: Parameters<(typeof client.api.v1.sessions)['logout.me']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1SessionsLogoutMeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1SessionsLogoutMutationKey() {
  return ['api', '/api/v1/sessions/logout', 'POST'] as const
}

export function getPostApiV1SessionsLogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sessions.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.sessions.logout.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.sessions.logout.post>[0]
      options: Parameters<typeof client.api.v1.sessions.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SessionsLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.sessions.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SessionsLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sessions.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.sessions.logout.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.sessions.logout.post>[0]
          options: Parameters<typeof client.api.v1.sessions.logout.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1SessionsLogoutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1PwGetPolicyQueryKey() {
  return ['api', '/api/v1/pw.getPolicy'] as const
}

export function getApiV1PwGetPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['pw.getPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['pw.getPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['pw.getPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['pw.getPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1PwGetPolicyQueryKey>
  >({
    queryKey: getApiV1PwGetPolicyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['pw.getPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1PwGetPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['pw.getPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['pw.getPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['pw.getPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PwGetPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['pw.getPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1PwGetPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1PwGetPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['pw.getPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['pw.getPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['pw.getPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PwGetPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['pw.getPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1PwGetPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1VideoConferenceCapabilitiesQueryKey() {
  return ['api', '/api/v1/video-conference.capabilities'] as const
}

export function getApiV1VideoConferenceCapabilitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.capabilities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.capabilities']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['video-conference.capabilities']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-conference.capabilities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideoConferenceCapabilitiesQueryKey>
  >({
    queryKey: getApiV1VideoConferenceCapabilitiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['video-conference.capabilities'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideoConferenceCapabilities<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.capabilities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.capabilities']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-conference.capabilities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoConferenceCapabilitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['video-conference.capabilities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1VideoConferenceCapabilitiesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideoConferenceCapabilities<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.capabilities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.capabilities']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-conference.capabilities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoConferenceCapabilitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['video-conference.capabilities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1VideoConferenceCapabilitiesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1VideoConferenceListQueryKey(
  options: Parameters<(typeof client.api.v1)['video-conference.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/video-conference.list', keyArgs] as const
}

export function getApiV1VideoConferenceListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.list']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['video-conference.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-conference.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideoConferenceListQueryKey>
  >({
    queryKey: getApiV1VideoConferenceListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['video-conference.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideoConferenceList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-conference.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoConferenceListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['video-conference.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1VideoConferenceListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1VideoConferenceList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-conference.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoConferenceListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['video-conference.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1VideoConferenceListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1VideoConferenceInfoQueryKey(
  options: Parameters<(typeof client.api.v1)['video-conference.info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/video-conference.info', keyArgs] as const
}

export function getApiV1VideoConferenceInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.info']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['video-conference.info']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-conference.info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideoConferenceInfoQueryKey>
  >({
    queryKey: getApiV1VideoConferenceInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['video-conference.info'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideoConferenceInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.info']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-conference.info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoConferenceInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['video-conference.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1VideoConferenceInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1VideoConferenceInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.info']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-conference.info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoConferenceInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['video-conference.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1VideoConferenceInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1VideoConferenceProvidersQueryKey() {
  return ['api', '/api/v1/video-conference.providers'] as const
}

export function getApiV1VideoConferenceProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.providers']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['video-conference.providers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-conference.providers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideoConferenceProvidersQueryKey>
  >({
    queryKey: getApiV1VideoConferenceProvidersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['video-conference.providers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideoConferenceProviders<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.providers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-conference.providers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoConferenceProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['video-conference.providers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1VideoConferenceProvidersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideoConferenceProviders<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.providers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-conference.providers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoConferenceProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['video-conference.providers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1VideoConferenceProvidersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1VideoConferenceStartMutationKey() {
  return ['api', '/api/v1/video-conference.start', 'POST'] as const
}

export function getPostApiV1VideoConferenceStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-conference.start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['video-conference.start']['post']>[0]
      options: Parameters<(typeof client.api.v1)['video-conference.start']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideoConferenceStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-conference.start'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideoConferenceStart<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-conference.start']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['video-conference.start']['post']>[0]
          options: Parameters<(typeof client.api.v1)['video-conference.start']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VideoConferenceStartMutationOptions<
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

export function getPostApiV1VideoConferenceJoinMutationKey() {
  return ['api', '/api/v1/video-conference.join', 'POST'] as const
}

export function getPostApiV1VideoConferenceJoinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-conference.join']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['video-conference.join']['post']>[0]
      options: Parameters<(typeof client.api.v1)['video-conference.join']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideoConferenceJoinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-conference.join'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideoConferenceJoin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-conference.join']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['video-conference.join']['post']>[0]
          options: Parameters<(typeof client.api.v1)['video-conference.join']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VideoConferenceJoinMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1VideoConferenceCancelMutationKey() {
  return ['api', '/api/v1/video-conference.cancel', 'POST'] as const
}

export function getPostApiV1VideoConferenceCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-conference.cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['video-conference.cancel']['post']>[0]
      options: Parameters<(typeof client.api.v1)['video-conference.cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideoConferenceCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-conference.cancel'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideoConferenceCancel<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-conference.cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['video-conference.cancel']['post']>[0]
          options: Parameters<(typeof client.api.v1)['video-conference.cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VideoConferenceCancelMutationOptions<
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

export function getPostApiV1VideoConferenceDeclineMutationKey() {
  return ['api', '/api/v1/video-conference.decline', 'POST'] as const
}

export function getPostApiV1VideoConferenceDeclineMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.decline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-conference.decline']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['video-conference.decline']['post']>[0]
      options: Parameters<(typeof client.api.v1)['video-conference.decline']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideoConferenceDeclineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-conference.decline'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideoConferenceDecline<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.decline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-conference.decline']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['video-conference.decline']['post']>[0]
          options: Parameters<(typeof client.api.v1)['video-conference.decline']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VideoConferenceDeclineMutationOptions<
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

export function getPostApiV1VideoConferenceLeaveMutationKey() {
  return ['api', '/api/v1/video-conference.leave', 'POST'] as const
}

export function getPostApiV1VideoConferenceLeaveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-conference.leave']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['video-conference.leave']['post']>[0]
      options: Parameters<(typeof client.api.v1)['video-conference.leave']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideoConferenceLeaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-conference.leave'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideoConferenceLeave<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-conference.leave']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['video-conference.leave']['post']>[0]
          options: Parameters<(typeof client.api.v1)['video-conference.leave']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VideoConferenceLeaveMutationOptions<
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

export function getPostApiV1VideoConferenceHeartbeatMutationKey() {
  return ['api', '/api/v1/video-conference.heartbeat', 'POST'] as const
}

export function getPostApiV1VideoConferenceHeartbeatMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.heartbeat']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-conference.heartbeat']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['video-conference.heartbeat']['post']>[0]
      options: Parameters<(typeof client.api.v1)['video-conference.heartbeat']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideoConferenceHeartbeatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-conference.heartbeat'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideoConferenceHeartbeat<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.heartbeat']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-conference.heartbeat']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['video-conference.heartbeat']['post']>[0]
          options: Parameters<(typeof client.api.v1)['video-conference.heartbeat']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VideoConferenceHeartbeatMutationOptions<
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

export function getPostApiV1VideoConferenceRingMutationKey() {
  return ['api', '/api/v1/video-conference.ring', 'POST'] as const
}

export function getPostApiV1VideoConferenceRingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.ring']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-conference.ring']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['video-conference.ring']['post']>[0]
      options: Parameters<(typeof client.api.v1)['video-conference.ring']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideoConferenceRingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-conference.ring'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideoConferenceRing<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.ring']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-conference.ring']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['video-conference.ring']['post']>[0]
          options: Parameters<(typeof client.api.v1)['video-conference.ring']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VideoConferenceRingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1VideoConferenceAddParticipantsMutationKey() {
  return ['api', '/api/v1/video-conference.add-participants', 'POST'] as const
}

export function getPostApiV1VideoConferenceAddParticipantsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['video-conference.add-participants']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-conference.add-participants']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['video-conference.add-participants']['post']>[0]
      options: Parameters<(typeof client.api.v1)['video-conference.add-participants']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideoConferenceAddParticipantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-conference.add-participants'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideoConferenceAddParticipants<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['video-conference.add-participants']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-conference.add-participants']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['video-conference.add-participants']['post']>[0]
          options: Parameters<
            (typeof client.api.v1)['video-conference.add-participants']['post']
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
  const mutationDefaults = getPostApiV1VideoConferenceAddParticipantsMutationOptions<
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

export function getPostApiV1VideoConferenceRenameMutationKey() {
  return ['api', '/api/v1/video-conference.rename', 'POST'] as const
}

export function getPostApiV1VideoConferenceRenameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.rename']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-conference.rename']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['video-conference.rename']['post']>[0]
      options: Parameters<(typeof client.api.v1)['video-conference.rename']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideoConferenceRenameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-conference.rename'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideoConferenceRename<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.rename']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-conference.rename']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['video-conference.rename']['post']>[0]
          options: Parameters<(typeof client.api.v1)['video-conference.rename']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VideoConferenceRenameMutationOptions<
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

export function getPostApiV1VideoConferenceShareChatMutationKey() {
  return ['api', '/api/v1/video-conference.share-chat', 'POST'] as const
}

export function getPostApiV1VideoConferenceShareChatMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.share-chat']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-conference.share-chat']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['video-conference.share-chat']['post']>[0]
      options: Parameters<(typeof client.api.v1)['video-conference.share-chat']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideoConferenceShareChatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-conference.share-chat'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideoConferenceShareChat<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.share-chat']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-conference.share-chat']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['video-conference.share-chat']['post']>[0]
          options: Parameters<(typeof client.api.v1)['video-conference.share-chat']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1VideoConferenceShareChatMutationOptions<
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

export function getApiV1VideoConferenceJoinableQueryKey() {
  return ['api', '/api/v1/video-conference.joinable'] as const
}

export function getApiV1VideoConferenceJoinableQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.joinable']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.joinable']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['video-conference.joinable']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['video-conference.joinable']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1VideoConferenceJoinableQueryKey>
  >({
    queryKey: getApiV1VideoConferenceJoinableQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['video-conference.joinable'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1VideoConferenceJoinable<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.joinable']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.joinable']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-conference.joinable']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoConferenceJoinableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['video-conference.joinable']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1VideoConferenceJoinableQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1VideoConferenceJoinable<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.joinable']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['video-conference.joinable']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['video-conference.joinable']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1VideoConferenceJoinableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['video-conference.joinable']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1VideoConferenceJoinableQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1MediaCallsStateQueryKey() {
  return ['api', '/api/v1/media-calls.state'] as const
}

export function getApiV1MediaCallsStateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['media-calls.state']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['media-calls.state']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['media-calls.state']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['media-calls.state']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MediaCallsStateQueryKey>
  >({
    queryKey: getApiV1MediaCallsStateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['media-calls.state'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1MediaCallsState<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['media-calls.state']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['media-calls.state']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['media-calls.state']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MediaCallsStateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['media-calls.state']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1MediaCallsStateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1MediaCallsState<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['media-calls.state']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['media-calls.state']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['media-calls.state']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MediaCallsStateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['media-calls.state']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1MediaCallsStateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1MediaCallsInfoQueryKey(
  options: Parameters<(typeof client.api.v1)['media-calls.info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/media-calls.info', keyArgs] as const
}

export function getApiV1MediaCallsInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['media-calls.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['media-calls.info']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['media-calls.info']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['media-calls.info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MediaCallsInfoQueryKey>
  >({
    queryKey: getApiV1MediaCallsInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['media-calls.info'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1MediaCallsInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['media-calls.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['media-calls.info']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['media-calls.info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MediaCallsInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['media-calls.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1MediaCallsInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1MediaCallsInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['media-calls.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['media-calls.info']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['media-calls.info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MediaCallsInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['media-calls.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1MediaCallsInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1AuditAuditionsQueryKey(
  options: Parameters<(typeof client.api.v1)['audit.auditions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/audit.auditions', keyArgs] as const
}

export function getApiV1AuditAuditionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['audit.auditions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['audit.auditions']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['audit.auditions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['audit.auditions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AuditAuditionsQueryKey>
  >({
    queryKey: getApiV1AuditAuditionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['audit.auditions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AuditAuditions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['audit.auditions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['audit.auditions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['audit.auditions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AuditAuditionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['audit.auditions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1AuditAuditionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1AuditAuditions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['audit.auditions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['audit.auditions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['audit.auditions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AuditAuditionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['audit.auditions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1AuditAuditionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1AuditMessagesMutationKey() {
  return ['api', '/api/v1/audit.messages', 'POST'] as const
}

export function getPostApiV1AuditMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['audit.messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['audit.messages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['audit.messages']['post']>[0]
      options: Parameters<(typeof client.api.v1)['audit.messages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AuditMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['audit.messages'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AuditMessages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['audit.messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['audit.messages']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['audit.messages']['post']>[0]
          options: Parameters<(typeof client.api.v1)['audit.messages']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AuditMessagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1AuditOmnichannelMessagesMutationKey() {
  return ['api', '/api/v1/audit.omnichannelMessages', 'POST'] as const
}

export function getPostApiV1AuditOmnichannelMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['audit.omnichannelMessages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['audit.omnichannelMessages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['audit.omnichannelMessages']['post']>[0]
      options: Parameters<(typeof client.api.v1)['audit.omnichannelMessages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AuditOmnichannelMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['audit.omnichannelMessages'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AuditOmnichannelMessages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['audit.omnichannelMessages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['audit.omnichannelMessages']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['audit.omnichannelMessages']['post']>[0]
          options: Parameters<(typeof client.api.v1)['audit.omnichannelMessages']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AuditOmnichannelMessagesMutationOptions<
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
