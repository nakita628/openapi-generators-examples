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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.apps.public>[0]>) {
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
      const { data, error } = await client.api.apps
        .public(toValue(params))
        .incoming.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.apps.public>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.apps.public>[0]>) {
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
        .public(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.apps.public>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.apps.public>['templateMessage']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.apps.public>['templateMessage']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.apps.public>['templateMessage']['post']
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.apps.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.apps.post>[0]
            options: Parameters<typeof client.api.apps.post>[1]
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

export function getApiAppsLogsQueryOptions(
  options: Parameters<typeof client.api.apps.logs.get>[0],
) {
  return {
    queryKey: getApiAppsLogsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.apps.logs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAppsLogs<
  TData = Extract<Awaited<ReturnType<typeof client.api.apps.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.apps.logs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.apps.logs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.apps.logs.get>>, { error: null }>['data'],
          ReturnType<typeof getApiAppsLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.apps.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAppsLogsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.apps.logs.get({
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

export function getAppIdLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.app>[0]>,
  options: Parameters<ReturnType<typeof client.app>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app', '/app/{id}/logs', toValue(params), keyArgs] as const
}

export function getAppIdLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.app>[0]>,
  options: Parameters<ReturnType<typeof client.app>['logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppIdLogsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .app(toValue(params))
        .logs.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.app>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.app>['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.app>['logs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppIdLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.app>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppIdLogsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .app(toValue(params))
          .logs.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiAppsMarketplaceQueryOptions(
  options: Parameters<typeof client.api.apps.marketplace.get>[0],
) {
  return {
    queryKey: getApiAppsMarketplaceQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.apps.marketplace.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.apps.marketplace.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.apps.marketplace.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAppsMarketplaceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.apps.marketplace.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAppsMarketplaceQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.apps.marketplace.get({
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

export function getApiAppsCategoriesQueryKey() {
  return ['api', '/api/apps/categories'] as const
}

export function getApiAppsCategoriesQueryOptions(
  options: Parameters<typeof client.api.apps.categories.get>[0],
) {
  return {
    queryKey: getApiAppsCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.apps.categories.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.apps.categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.apps.categories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAppsCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.apps.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAppsCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.apps.categories.get({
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

export function getApiAppsInstalledQueryKey() {
  return ['api', '/api/apps/installed'] as const
}

export function getApiAppsInstalledQueryOptions(
  options: Parameters<typeof client.api.apps.installed.get>[0],
) {
  return {
    queryKey: getApiAppsInstalledQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.apps.installed.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.apps.installed.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.apps.installed.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAppsInstalledQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.apps.installed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAppsInstalledQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.apps.installed.get({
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

export function getAppsCountQueryKey() {
  return ['apps', '/apps/count'] as const
}

export function getAppsCountQueryOptions(options: Parameters<typeof client.apps.count.get>[0]) {
  return {
    queryKey: getAppsCountQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apps.count.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppsCount<
  TData = Extract<Awaited<ReturnType<typeof client.apps.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.count.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.apps.count.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.apps.count.get>>, { error: null }>['data'],
          ReturnType<typeof getAppsCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.apps.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppsCountQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apps.count.get({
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

export function getAppsBuildExternalAppRequestQueryKey() {
  return ['apps', '/apps/buildExternalAppRequest'] as const
}

export function getAppsBuildExternalAppRequestQueryOptions(
  options: Parameters<typeof client.apps.buildExternalAppRequest.get>[0],
) {
  return {
    queryKey: getAppsBuildExternalAppRequestQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apps.buildExternalAppRequest.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.apps.buildExternalAppRequest.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.apps.buildExternalAppRequest.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsBuildExternalAppRequestQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getAppsBuildExternalAppRequestQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apps.buildExternalAppRequest.get({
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

export function getApiAppsAppIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.apps>[0]>,
) {
  return ['api', '/api/apps/{appId}', toValue(params)] as const
}

export function getApiAppsAppIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.apps>[0]>,
  options: Parameters<ReturnType<typeof client.api.apps>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiAppsAppIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .apps(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiAppsAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.apps>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.apps>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.apps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.apps>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAppsAppIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.apps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAppsAppIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .apps(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.apps>[0]>) {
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
      const { data, error } = await client.api.apps(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
