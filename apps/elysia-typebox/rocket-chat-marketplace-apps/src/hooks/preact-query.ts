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

export function getAppKey() {
  return ['app'] as const
}

export function getAppsKey() {
  return ['apps'] as const
}

export function getPostApiAppsPublicAppIdIncomingMutationKey() {
  return ['api', '/api/apps/public/{app-id}/incoming', 'POST'] as const
}

export function getPostApiAppsPublicAppIdIncomingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.apps.public>['incoming']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.apps.public>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.apps.public>['incoming']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.apps.public>['incoming']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.apps.public>['incoming']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAppsPublicAppIdIncomingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.apps.public(params).incoming.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAppsPublicAppIdIncoming<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.apps.public>['incoming']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.apps.public>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.apps.public>['incoming']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.apps.public>['incoming']['post']>[0]
          options: Parameters<ReturnType<typeof client.api.apps.public>['incoming']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAppsPublicAppIdIncomingMutationOptions<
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

export function getPostApiAppsPublicAppIdTemplateMessageMutationKey() {
  return ['api', '/api/apps/public/{appId}/templateMessage', 'POST'] as const
}

export function getPostApiAppsPublicAppIdTemplateMessageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.apps.public>['templateMessage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.apps.public>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.apps.public>['templateMessage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.apps.public>['templateMessage']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.apps.public>['templateMessage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAppsPublicAppIdTemplateMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.apps
        .public(params)
        .templateMessage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAppsPublicAppIdTemplateMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.apps.public>['templateMessage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.apps.public>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.apps.public>['templateMessage']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.apps.public>['templateMessage']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.apps.public>['templateMessage']['post']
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
  const mutationDefaults = getPostApiAppsPublicAppIdTemplateMessageMutationOptions<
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

export function getPostApiAppsMutationKey() {
  return ['api', '/api/apps', 'POST'] as const
}

export function getPostApiAppsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.apps.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.apps.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.apps.post>[0]
      options: Parameters<typeof client.api.apps.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.apps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiApps<
  TError = Exclude<Awaited<ReturnType<typeof client.api.apps.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.apps.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.apps.post>[0]
          options: Parameters<typeof client.api.apps.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAppsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAppsLogsQueryKey(options: Parameters<typeof client.api.apps.logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/apps/logs', keyArgs] as const
}

export function getApiAppsLogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.apps.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.apps.logs.get>>['error'], null>,
>(options: Parameters<typeof client.api.apps.logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.apps.logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAppsLogsQueryKey>
  >({
    queryKey: getApiAppsLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.apps.logs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiAppsLogs<
  TData = Extract<Awaited<ReturnType<typeof client.api.apps.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.apps.logs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.apps.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAppsLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.apps.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiAppsLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAppsLogs<
  TData = Extract<Awaited<ReturnType<typeof client.api.apps.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.apps.logs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.apps.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAppsLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.apps.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiAppsLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAppIdLogsQueryKey(
  params: Parameters<typeof client.app>[0],
  options: Parameters<ReturnType<typeof client.app>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/{id}/logs', params, keyArgs] as const
}

export function getAppIdLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.app>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.app>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.app>[0],
  options: Parameters<ReturnType<typeof client.app>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.app>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppIdLogsQueryKey>
  >({
    queryKey: getAppIdLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .app(params)
        .logs.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAppIdLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.app>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.app>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.app>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.app>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppIdLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.app>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAppIdLogsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppIdLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.app>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.app>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.app>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.app>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppIdLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.app>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAppIdLogsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1VideoConferenceJitsiUpdateTimeoutMutationKey() {
  return ['api', '/api/v1/video-conference/jitsi.update-timeout', 'POST'] as const
}

export function getPostApiV1VideoConferenceJitsiUpdateTimeoutMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['video-conference']['jitsi.update-timeout']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1)['video-conference']['jitsi.update-timeout']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.api.v1)['video-conference']['jitsi.update-timeout']['post']
      >[0]
      options: Parameters<
        (typeof client.api.v1)['video-conference']['jitsi.update-timeout']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideoConferenceJitsiUpdateTimeoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-conference']['jitsi.update-timeout'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideoConferenceJitsiUpdateTimeout<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['video-conference']['jitsi.update-timeout']['post']>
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
            ReturnType<(typeof client.api.v1)['video-conference']['jitsi.update-timeout']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.api.v1)['video-conference']['jitsi.update-timeout']['post']
          >[0]
          options: Parameters<
            (typeof client.api.v1)['video-conference']['jitsi.update-timeout']['post']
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
  const mutationDefaults = getPostApiV1VideoConferenceJitsiUpdateTimeoutMutationOptions<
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

export function getApiAppsMarketplaceQueryKey() {
  return ['api', '/api/apps/marketplace'] as const
}

export function getApiAppsMarketplaceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.apps.marketplace.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.apps.marketplace.get>>['error'], null>,
>(options: Parameters<typeof client.api.apps.marketplace.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.apps.marketplace.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAppsMarketplaceQueryKey>
  >({
    queryKey: getApiAppsMarketplaceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.apps.marketplace.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiAppsMarketplace<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.apps.marketplace.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.apps.marketplace.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.apps.marketplace.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAppsMarketplaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.apps.marketplace.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiAppsMarketplaceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAppsMarketplace<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.apps.marketplace.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.apps.marketplace.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.apps.marketplace.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAppsMarketplaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.apps.marketplace.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiAppsMarketplaceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiAppsCategoriesQueryKey() {
  return ['api', '/api/apps/categories'] as const
}

export function getApiAppsCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.apps.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.apps.categories.get>>['error'], null>,
>(options: Parameters<typeof client.api.apps.categories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.apps.categories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAppsCategoriesQueryKey>
  >({
    queryKey: getApiAppsCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.apps.categories.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiAppsCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.apps.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.apps.categories.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.apps.categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAppsCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.apps.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiAppsCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAppsCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.apps.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.apps.categories.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.apps.categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAppsCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.apps.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiAppsCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiAppsInstalledQueryKey() {
  return ['api', '/api/apps/installed'] as const
}

export function getApiAppsInstalledQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.apps.installed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.apps.installed.get>>['error'], null>,
>(options: Parameters<typeof client.api.apps.installed.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.apps.installed.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAppsInstalledQueryKey>
  >({
    queryKey: getApiAppsInstalledQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.apps.installed.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiAppsInstalled<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.apps.installed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.apps.installed.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.apps.installed.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAppsInstalledQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.apps.installed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiAppsInstalledQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAppsInstalled<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.apps.installed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.apps.installed.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.apps.installed.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAppsInstalledQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.apps.installed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiAppsInstalledQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAppsCountQueryKey() {
  return ['apps', '/apps/count'] as const
}

export function getAppsCountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.apps.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.count.get>>['error'], null>,
>(options: Parameters<typeof client.apps.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.apps.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppsCountQueryKey>
  >({
    queryKey: getAppsCountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apps.count.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppsCount<
  TData = Extract<Awaited<ReturnType<typeof client.apps.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.count.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.apps.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAppsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.apps.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAppsCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppsCount<
  TData = Extract<Awaited<ReturnType<typeof client.apps.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.count.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.apps.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAppsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.apps.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAppsCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAppsBuildExternalAppRequestQueryKey() {
  return ['apps', '/apps/buildExternalAppRequest'] as const
}

export function getAppsBuildExternalAppRequestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apps.buildExternalAppRequest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apps.buildExternalAppRequest.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.apps.buildExternalAppRequest.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.apps.buildExternalAppRequest.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsBuildExternalAppRequestQueryKey>
  >({
    queryKey: getAppsBuildExternalAppRequestQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apps.buildExternalAppRequest.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppsBuildExternalAppRequest<
  TData = Extract<
    Awaited<ReturnType<typeof client.apps.buildExternalAppRequest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apps.buildExternalAppRequest.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.apps.buildExternalAppRequest.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppsBuildExternalAppRequestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.apps.buildExternalAppRequest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAppsBuildExternalAppRequestQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppsBuildExternalAppRequest<
  TData = Extract<
    Awaited<ReturnType<typeof client.apps.buildExternalAppRequest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apps.buildExternalAppRequest.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.apps.buildExternalAppRequest.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppsBuildExternalAppRequestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.apps.buildExternalAppRequest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAppsBuildExternalAppRequestQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiAppsAppIdQueryKey(params: Parameters<typeof client.api.apps>[0]) {
  return ['api', '/api/apps/{appId}', params] as const
}

export function getApiAppsAppIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.apps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.apps>[0],
  options: Parameters<ReturnType<typeof client.api.apps>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.apps>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAppsAppIdQueryKey>
  >({
    queryKey: getApiAppsAppIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .apps(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiAppsAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.apps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.apps>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.apps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAppsAppIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.apps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiAppsAppIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAppsAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.apps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.apps>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.apps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAppsAppIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.apps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiAppsAppIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiAppsAppIdMutationKey() {
  return ['api', '/api/apps/{appId}', 'DELETE'] as const
}

export function getDeleteApiAppsAppIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.apps>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.apps>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.apps>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.apps>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAppsAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.apps(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiAppsAppId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.apps>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.apps>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.apps>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.apps>['delete']>[0]
          options: Parameters<ReturnType<typeof client.api.apps>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiAppsAppIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
