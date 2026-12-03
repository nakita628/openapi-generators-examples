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

export function getAlertsResourceArnKey() {
  return ['alerts#resourceArn'] as const
}

export function getChannelKey() {
  return ['channel'] as const
}

export function getChannelsKey() {
  return ['channels'] as const
}

export function getConfigureLogsKey() {
  return ['configureLogs'] as const
}

export function getPlaybackConfigurationKey() {
  return ['playbackConfiguration'] as const
}

export function getPlaybackConfigurationsKey() {
  return ['playbackConfigurations'] as const
}

export function getPrefetchScheduleKey() {
  return ['prefetchSchedule'] as const
}

export function getSourceLocationKey() {
  return ['sourceLocation'] as const
}

export function getSourceLocationsKey() {
  return ['sourceLocations'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getPutConfigureLogsChannelMutationKey() {
  return ['configureLogs', '/configureLogs/channel', 'PUT'] as const
}

export function getPutConfigureLogsChannelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.configureLogs.channel.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.configureLogs.channel.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.configureLogs.channel.put>[0]
      options?: Parameters<typeof client.configureLogs.channel.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConfigureLogsChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.configureLogs.channel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConfigureLogsChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.configureLogs.channel.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.configureLogs.channel.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.configureLogs.channel.put>[0]
          options?: Parameters<typeof client.configureLogs.channel.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConfigureLogsChannelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutConfigureLogsPlaybackConfigurationMutationKey() {
  return ['configureLogs', '/configureLogs/playbackConfiguration', 'PUT'] as const
}

export function getPutConfigureLogsPlaybackConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.configureLogs.playbackConfiguration.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.configureLogs.playbackConfiguration.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.configureLogs.playbackConfiguration.put>[0]
      options?: Parameters<typeof client.configureLogs.playbackConfiguration.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConfigureLogsPlaybackConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.configureLogs.playbackConfiguration.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConfigureLogsPlaybackConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.configureLogs.playbackConfiguration.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.configureLogs.playbackConfiguration.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.configureLogs.playbackConfiguration.put>[0]
          options?: Parameters<typeof client.configureLogs.playbackConfiguration.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConfigureLogsPlaybackConfigurationMutationOptions<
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

export function getChannelChannelNameQueryKey(params: Parameters<typeof client.channel>[0]) {
  return ['channel', '/channel/{ChannelName}', params] as const
}

export function getChannelChannelNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.channel>[0],
  options?: Parameters<ReturnType<typeof client.channel>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChannelChannelNameQueryKey>
  >({
    queryKey: getChannelChannelNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channel(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChannelChannelName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.channel>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelChannelNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channel>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChannelChannelNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChannelChannelName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.channel>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelChannelNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channel>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChannelChannelNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutChannelChannelNameMutationKey() {
  return ['channel', '/channel/{ChannelName}', 'PUT'] as const
}

export function getPutChannelChannelNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channel>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channel>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.channel>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channel>['put']>[0]
      options?: Parameters<ReturnType<typeof client.channel>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelChannelNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChannelChannelName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channel>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channel>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channel>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.channel>['put']>[0]
          options?: Parameters<ReturnType<typeof client.channel>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutChannelChannelNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelChannelNameMutationKey() {
  return ['channel', '/channel/{ChannelName}', 'POST'] as const
}

export function getPostChannelChannelNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channel>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channel>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channel>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channel>['post']>[0]
      options?: Parameters<ReturnType<typeof client.channel>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelChannelNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelChannelName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channel>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channel>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channel>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.channel>['post']>[0]
          options?: Parameters<ReturnType<typeof client.channel>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelChannelNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteChannelChannelNameMutationKey() {
  return ['channel', '/channel/{ChannelName}', 'DELETE'] as const
}

export function getDeleteChannelChannelNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channel>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channel>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channel>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.channel>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.channel>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelChannelNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChannelChannelName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channel>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channel>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channel>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.channel>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.channel>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteChannelChannelNameMutationOptions<TError, TOnMutateResult>(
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

export function getSourceLocationSourceLocationNameLiveSourceLiveSourceNameQueryKey(
  params: Parameters<typeof client.sourceLocation>[0],
  params2: Parameters<ReturnType<typeof client.sourceLocation>['liveSource']>[0],
) {
  return [
    'sourceLocation',
    '/sourceLocation/{SourceLocationName}/liveSource/{LiveSourceName}',
    params,
    params2,
  ] as const
}

export function getSourceLocationSourceLocationNameLiveSourceLiveSourceNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  params2: Parameters<ReturnType<typeof client.sourceLocation>['liveSource']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSourceLocationSourceLocationNameLiveSourceLiveSourceNameQueryKey>
  >({
    queryKey: getSourceLocationSourceLocationNameLiveSourceLiveSourceNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sourceLocation(params)
        .liveSource(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSourceLocationSourceLocationNameLiveSourceLiveSourceName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  params2: Parameters<ReturnType<typeof client.sourceLocation>['liveSource']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSourceLocationSourceLocationNameLiveSourceLiveSourceNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSourceLocationSourceLocationNameLiveSourceLiveSourceNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSourceLocationSourceLocationNameLiveSourceLiveSourceName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  params2: Parameters<ReturnType<typeof client.sourceLocation>['liveSource']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSourceLocationSourceLocationNameLiveSourceLiveSourceNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSourceLocationSourceLocationNameLiveSourceLiveSourceNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSourceLocationSourceLocationNameLiveSourceLiveSourceNameMutationKey() {
  return [
    'sourceLocation',
    '/sourceLocation/{SourceLocationName}/liveSource/{LiveSourceName}',
    'PUT',
  ] as const
}

export function getPutSourceLocationSourceLocationNameLiveSourceLiveSourceNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  params2: Parameters<ReturnType<typeof client.sourceLocation>['liveSource']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSourceLocationSourceLocationNameLiveSourceLiveSourceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sourceLocation(params)
        .liveSource(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSourceLocationSourceLocationNameLiveSourceLiveSourceName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  params2: Parameters<ReturnType<typeof client.sourceLocation>['liveSource']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['put']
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
  const mutationDefaults =
    getPutSourceLocationSourceLocationNameLiveSourceLiveSourceNameMutationOptions<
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

export function getPostSourceLocationSourceLocationNameLiveSourceLiveSourceNameMutationKey() {
  return [
    'sourceLocation',
    '/sourceLocation/{SourceLocationName}/liveSource/{LiveSourceName}',
    'POST',
  ] as const
}

export function getPostSourceLocationSourceLocationNameLiveSourceLiveSourceNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  params2: Parameters<ReturnType<typeof client.sourceLocation>['liveSource']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSourceLocationSourceLocationNameLiveSourceLiveSourceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sourceLocation(params)
        .liveSource(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSourceLocationSourceLocationNameLiveSourceLiveSourceName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  params2: Parameters<ReturnType<typeof client.sourceLocation>['liveSource']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['post']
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
  const mutationDefaults =
    getPostSourceLocationSourceLocationNameLiveSourceLiveSourceNameMutationOptions<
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

export function getDeleteSourceLocationSourceLocationNameLiveSourceLiveSourceNameMutationKey() {
  return [
    'sourceLocation',
    '/sourceLocation/{SourceLocationName}/liveSource/{LiveSourceName}',
    'DELETE',
  ] as const
}

export function getDeleteSourceLocationSourceLocationNameLiveSourceLiveSourceNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  params2: Parameters<ReturnType<typeof client.sourceLocation>['liveSource']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSourceLocationSourceLocationNameLiveSourceLiveSourceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sourceLocation(params)
        .liveSource(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSourceLocationSourceLocationNameLiveSourceLiveSourceName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  params2: Parameters<ReturnType<typeof client.sourceLocation>['liveSource']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['delete']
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
  const mutationDefaults =
    getDeleteSourceLocationSourceLocationNameLiveSourceLiveSourceNameMutationOptions<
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

export function getPrefetchSchedulePlaybackConfigurationNameNameQueryKey(
  params: Parameters<typeof client.prefetchSchedule>[0],
  params2: Parameters<ReturnType<typeof client.prefetchSchedule>>[0],
) {
  return [
    'prefetchSchedule',
    '/prefetchSchedule/{PlaybackConfigurationName}/{Name}',
    params,
    params2,
  ] as const
}

export function getPrefetchSchedulePlaybackConfigurationNameNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prefetchSchedule>[0],
  params2: Parameters<ReturnType<typeof client.prefetchSchedule>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.prefetchSchedule>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPrefetchSchedulePlaybackConfigurationNameNameQueryKey>
  >({
    queryKey: getPrefetchSchedulePlaybackConfigurationNameNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .prefetchSchedule(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePrefetchSchedulePlaybackConfigurationNameName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prefetchSchedule>[0],
  params2: Parameters<ReturnType<typeof client.prefetchSchedule>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPrefetchSchedulePlaybackConfigurationNameNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.prefetchSchedule>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPrefetchSchedulePlaybackConfigurationNameNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePrefetchSchedulePlaybackConfigurationNameName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prefetchSchedule>[0],
  params2: Parameters<ReturnType<typeof client.prefetchSchedule>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPrefetchSchedulePlaybackConfigurationNameNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.prefetchSchedule>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPrefetchSchedulePlaybackConfigurationNameNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPrefetchSchedulePlaybackConfigurationNameNameMutationKey() {
  return [
    'prefetchSchedule',
    '/prefetchSchedule/{PlaybackConfigurationName}/{Name}',
    'POST',
  ] as const
}

export function getPostPrefetchSchedulePlaybackConfigurationNameNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prefetchSchedule>[0],
  params2: Parameters<ReturnType<typeof client.prefetchSchedule>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.prefetchSchedule>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.prefetchSchedule>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPrefetchSchedulePlaybackConfigurationNameNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prefetchSchedule(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPrefetchSchedulePlaybackConfigurationNameName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prefetchSchedule>[0],
  params2: Parameters<ReturnType<typeof client.prefetchSchedule>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.prefetchSchedule>>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.prefetchSchedule>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPrefetchSchedulePlaybackConfigurationNameNameMutationOptions<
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

export function getDeletePrefetchSchedulePlaybackConfigurationNameNameMutationKey() {
  return [
    'prefetchSchedule',
    '/prefetchSchedule/{PlaybackConfigurationName}/{Name}',
    'DELETE',
  ] as const
}

export function getDeletePrefetchSchedulePlaybackConfigurationNameNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prefetchSchedule>[0],
  params2: Parameters<ReturnType<typeof client.prefetchSchedule>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.prefetchSchedule>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.prefetchSchedule>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePrefetchSchedulePlaybackConfigurationNameNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prefetchSchedule(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePrefetchSchedulePlaybackConfigurationNameName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prefetchSchedule>[0],
  params2: Parameters<ReturnType<typeof client.prefetchSchedule>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.prefetchSchedule>>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.prefetchSchedule>>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePrefetchSchedulePlaybackConfigurationNameNameMutationOptions<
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

export function getChannelChannelNameProgramProgramNameQueryKey(
  params: Parameters<typeof client.channel>[0],
  params2: Parameters<ReturnType<typeof client.channel>['program']>[0],
) {
  return ['channel', '/channel/{ChannelName}/program/{ProgramName}', params, params2] as const
}

export function getChannelChannelNameProgramProgramNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channel>[0],
  params2: Parameters<ReturnType<typeof client.channel>['program']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelChannelNameProgramProgramNameQueryKey>
  >({
    queryKey: getChannelChannelNameProgramProgramNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channel(params)
        .program(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChannelChannelNameProgramProgramName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channel>[0],
  params2: Parameters<ReturnType<typeof client.channel>['program']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelChannelNameProgramProgramNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChannelChannelNameProgramProgramNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChannelChannelNameProgramProgramName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channel>[0],
  params2: Parameters<ReturnType<typeof client.channel>['program']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelChannelNameProgramProgramNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChannelChannelNameProgramProgramNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutChannelChannelNameProgramProgramNameMutationKey() {
  return ['channel', '/channel/{ChannelName}/program/{ProgramName}', 'PUT'] as const
}

export function getPutChannelChannelNameProgramProgramNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channel>[0],
  params2: Parameters<ReturnType<typeof client.channel>['program']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelChannelNameProgramProgramNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel(params).program(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChannelChannelNameProgramProgramName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channel>[0],
  params2: Parameters<ReturnType<typeof client.channel>['program']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutChannelChannelNameProgramProgramNameMutationOptions<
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

export function getPostChannelChannelNameProgramProgramNameMutationKey() {
  return ['channel', '/channel/{ChannelName}/program/{ProgramName}', 'POST'] as const
}

export function getPostChannelChannelNameProgramProgramNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channel>[0],
  params2: Parameters<ReturnType<typeof client.channel>['program']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelChannelNameProgramProgramNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel(params).program(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelChannelNameProgramProgramName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channel>[0],
  params2: Parameters<ReturnType<typeof client.channel>['program']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelChannelNameProgramProgramNameMutationOptions<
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

export function getDeleteChannelChannelNameProgramProgramNameMutationKey() {
  return ['channel', '/channel/{ChannelName}/program/{ProgramName}', 'DELETE'] as const
}

export function getDeleteChannelChannelNameProgramProgramNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channel>[0],
  params2: Parameters<ReturnType<typeof client.channel>['program']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelChannelNameProgramProgramNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel(params).program(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChannelChannelNameProgramProgramName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channel>[0],
  params2: Parameters<ReturnType<typeof client.channel>['program']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.channel>['program']>['delete']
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
  const mutationDefaults = getDeleteChannelChannelNameProgramProgramNameMutationOptions<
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

export function getSourceLocationSourceLocationNameQueryKey(
  params: Parameters<typeof client.sourceLocation>[0],
) {
  return ['sourceLocation', '/sourceLocation/{SourceLocationName}', params] as const
}

export function getSourceLocationSourceLocationNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  options?: Parameters<ReturnType<typeof client.sourceLocation>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSourceLocationSourceLocationNameQueryKey>
  >({
    queryKey: getSourceLocationSourceLocationNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sourceLocation(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSourceLocationSourceLocationName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSourceLocationSourceLocationNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sourceLocation>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSourceLocationSourceLocationNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSourceLocationSourceLocationName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSourceLocationSourceLocationNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sourceLocation>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSourceLocationSourceLocationNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSourceLocationSourceLocationNameMutationKey() {
  return ['sourceLocation', '/sourceLocation/{SourceLocationName}', 'PUT'] as const
}

export function getPutSourceLocationSourceLocationNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sourceLocation>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sourceLocation>['put']>[0]
      options?: Parameters<ReturnType<typeof client.sourceLocation>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSourceLocationSourceLocationNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sourceLocation(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSourceLocationSourceLocationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sourceLocation>['put']>[0]
          options?: Parameters<ReturnType<typeof client.sourceLocation>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSourceLocationSourceLocationNameMutationOptions<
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

export function getPostSourceLocationSourceLocationNameMutationKey() {
  return ['sourceLocation', '/sourceLocation/{SourceLocationName}', 'POST'] as const
}

export function getPostSourceLocationSourceLocationNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sourceLocation>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sourceLocation>['post']>[0]
      options?: Parameters<ReturnType<typeof client.sourceLocation>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSourceLocationSourceLocationNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sourceLocation(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSourceLocationSourceLocationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sourceLocation>['post']>[0]
          options?: Parameters<ReturnType<typeof client.sourceLocation>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSourceLocationSourceLocationNameMutationOptions<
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

export function getDeleteSourceLocationSourceLocationNameMutationKey() {
  return ['sourceLocation', '/sourceLocation/{SourceLocationName}', 'DELETE'] as const
}

export function getDeleteSourceLocationSourceLocationNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sourceLocation>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sourceLocation>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sourceLocation>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSourceLocationSourceLocationNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sourceLocation(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSourceLocationSourceLocationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sourceLocation>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.sourceLocation>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSourceLocationSourceLocationNameMutationOptions<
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

export function getSourceLocationSourceLocationNameVodSourceVodSourceNameQueryKey(
  params: Parameters<typeof client.sourceLocation>[0],
  params2: Parameters<ReturnType<typeof client.sourceLocation>['vodSource']>[0],
) {
  return [
    'sourceLocation',
    '/sourceLocation/{SourceLocationName}/vodSource/{VodSourceName}',
    params,
    params2,
  ] as const
}

export function getSourceLocationSourceLocationNameVodSourceVodSourceNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  params2: Parameters<ReturnType<typeof client.sourceLocation>['vodSource']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSourceLocationSourceLocationNameVodSourceVodSourceNameQueryKey>
  >({
    queryKey: getSourceLocationSourceLocationNameVodSourceVodSourceNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sourceLocation(params)
        .vodSource(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSourceLocationSourceLocationNameVodSourceVodSourceName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  params2: Parameters<ReturnType<typeof client.sourceLocation>['vodSource']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSourceLocationSourceLocationNameVodSourceVodSourceNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSourceLocationSourceLocationNameVodSourceVodSourceNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSourceLocationSourceLocationNameVodSourceVodSourceName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  params2: Parameters<ReturnType<typeof client.sourceLocation>['vodSource']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSourceLocationSourceLocationNameVodSourceVodSourceNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSourceLocationSourceLocationNameVodSourceVodSourceNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSourceLocationSourceLocationNameVodSourceVodSourceNameMutationKey() {
  return [
    'sourceLocation',
    '/sourceLocation/{SourceLocationName}/vodSource/{VodSourceName}',
    'PUT',
  ] as const
}

export function getPutSourceLocationSourceLocationNameVodSourceVodSourceNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  params2: Parameters<ReturnType<typeof client.sourceLocation>['vodSource']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSourceLocationSourceLocationNameVodSourceVodSourceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sourceLocation(params)
        .vodSource(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSourceLocationSourceLocationNameVodSourceVodSourceName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  params2: Parameters<ReturnType<typeof client.sourceLocation>['vodSource']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['put']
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
  const mutationDefaults =
    getPutSourceLocationSourceLocationNameVodSourceVodSourceNameMutationOptions<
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

export function getPostSourceLocationSourceLocationNameVodSourceVodSourceNameMutationKey() {
  return [
    'sourceLocation',
    '/sourceLocation/{SourceLocationName}/vodSource/{VodSourceName}',
    'POST',
  ] as const
}

export function getPostSourceLocationSourceLocationNameVodSourceVodSourceNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  params2: Parameters<ReturnType<typeof client.sourceLocation>['vodSource']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSourceLocationSourceLocationNameVodSourceVodSourceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sourceLocation(params)
        .vodSource(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSourceLocationSourceLocationNameVodSourceVodSourceName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  params2: Parameters<ReturnType<typeof client.sourceLocation>['vodSource']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['post']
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
  const mutationDefaults =
    getPostSourceLocationSourceLocationNameVodSourceVodSourceNameMutationOptions<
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

export function getDeleteSourceLocationSourceLocationNameVodSourceVodSourceNameMutationKey() {
  return [
    'sourceLocation',
    '/sourceLocation/{SourceLocationName}/vodSource/{VodSourceName}',
    'DELETE',
  ] as const
}

export function getDeleteSourceLocationSourceLocationNameVodSourceVodSourceNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  params2: Parameters<ReturnType<typeof client.sourceLocation>['vodSource']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSourceLocationSourceLocationNameVodSourceVodSourceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sourceLocation(params)
        .vodSource(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSourceLocationSourceLocationNameVodSourceVodSourceName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  params2: Parameters<ReturnType<typeof client.sourceLocation>['vodSource']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['delete']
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
  const mutationDefaults =
    getDeleteSourceLocationSourceLocationNameVodSourceVodSourceNameMutationOptions<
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

export function getChannelChannelNamePolicyQueryKey(params: Parameters<typeof client.channel>[0]) {
  return ['channel', '/channel/{ChannelName}/policy', params] as const
}

export function getChannelChannelNamePolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channel>[0],
  options?: Parameters<ReturnType<typeof client.channel>['policy']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelChannelNamePolicyQueryKey>
  >({
    queryKey: getChannelChannelNamePolicyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channel(params)
        .policy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChannelChannelNamePolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channel>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelChannelNamePolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channel>['policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChannelChannelNamePolicyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChannelChannelNamePolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channel>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelChannelNamePolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channel>['policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChannelChannelNamePolicyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutChannelChannelNamePolicyMutationKey() {
  return ['channel', '/channel/{ChannelName}/policy', 'PUT'] as const
}

export function getPutChannelChannelNamePolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channel>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channel>['policy']['put']>[0]
      options?: Parameters<ReturnType<typeof client.channel>['policy']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelChannelNamePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel(params).policy.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChannelChannelNamePolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channel>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.channel>['policy']['put']>[0]
          options?: Parameters<ReturnType<typeof client.channel>['policy']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutChannelChannelNamePolicyMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteChannelChannelNamePolicyMutationKey() {
  return ['channel', '/channel/{ChannelName}/policy', 'DELETE'] as const
}

export function getDeleteChannelChannelNamePolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channel>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.channel>['policy']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.channel>['policy']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelChannelNamePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel(params).policy.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChannelChannelNamePolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channel>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.channel>['policy']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.channel>['policy']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteChannelChannelNamePolicyMutationOptions<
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

export function getPlaybackConfigurationNameQueryKey(
  params: Parameters<typeof client.playbackConfiguration>[0],
) {
  return ['playbackConfiguration', '/playbackConfiguration/{Name}', params] as const
}

export function getPlaybackConfigurationNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.playbackConfiguration>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.playbackConfiguration>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.playbackConfiguration>[0],
  options?: Parameters<ReturnType<typeof client.playbackConfiguration>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.playbackConfiguration>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlaybackConfigurationNameQueryKey>
  >({
    queryKey: getPlaybackConfigurationNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .playbackConfiguration(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePlaybackConfigurationName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.playbackConfiguration>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.playbackConfiguration>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.playbackConfiguration>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.playbackConfiguration>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlaybackConfigurationNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.playbackConfiguration>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPlaybackConfigurationNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlaybackConfigurationName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.playbackConfiguration>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.playbackConfiguration>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.playbackConfiguration>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.playbackConfiguration>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlaybackConfigurationNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.playbackConfiguration>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlaybackConfigurationNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeletePlaybackConfigurationNameMutationKey() {
  return ['playbackConfiguration', '/playbackConfiguration/{Name}', 'DELETE'] as const
}

export function getDeletePlaybackConfigurationNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.playbackConfiguration>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.playbackConfiguration>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.playbackConfiguration>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.playbackConfiguration>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.playbackConfiguration>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePlaybackConfigurationNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.playbackConfiguration(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePlaybackConfigurationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.playbackConfiguration>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.playbackConfiguration>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.playbackConfiguration>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.playbackConfiguration>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.playbackConfiguration>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePlaybackConfigurationNameMutationOptions<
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

export function getChannelChannelNameScheduleQueryKey(
  params: Parameters<typeof client.channel>[0],
  options?: Parameters<ReturnType<typeof client.channel>['schedule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channel', '/channel/{ChannelName}/schedule', params, keyArgs] as const
}

export function getChannelChannelNameScheduleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channel>['schedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channel>['schedule']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channel>[0],
  options?: Parameters<ReturnType<typeof client.channel>['schedule']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channel>['schedule']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelChannelNameScheduleQueryKey>
  >({
    queryKey: getChannelChannelNameScheduleQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channel(params)
        .schedule.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChannelChannelNameSchedule<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channel>['schedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channel>['schedule']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channel>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channel>['schedule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelChannelNameScheduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channel>['schedule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChannelChannelNameScheduleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChannelChannelNameSchedule<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channel>['schedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channel>['schedule']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channel>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channel>['schedule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelChannelNameScheduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channel>['schedule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChannelChannelNameScheduleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAlertsResourceArnQueryKey(
  options: Parameters<(typeof client)['alerts#resourceArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['alerts#resourceArn', '/alerts#resourceArn', keyArgs] as const
}

export function getAlertsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['alerts#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['alerts#resourceArn']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['alerts#resourceArn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['alerts#resourceArn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAlertsResourceArnQueryKey>
  >({
    queryKey: getAlertsResourceArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['alerts#resourceArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAlertsResourceArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['alerts#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['alerts#resourceArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['alerts#resourceArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlertsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['alerts#resourceArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAlertsResourceArnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAlertsResourceArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['alerts#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['alerts#resourceArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['alerts#resourceArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlertsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['alerts#resourceArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAlertsResourceArnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getChannelsQueryKey(options?: Parameters<typeof client.channels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels', keyArgs] as const
}

export function getChannelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.get>>['error'], null>,
>(options?: Parameters<typeof client.channels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsQueryKey>
  >({
    queryKey: getChannelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.channels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChannels<
  TData = Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChannelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChannels<
  TData = Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChannelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSourceLocationSourceLocationNameLiveSourcesQueryKey(
  params: Parameters<typeof client.sourceLocation>[0],
  options?: Parameters<ReturnType<typeof client.sourceLocation>['liveSources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sourceLocation',
    '/sourceLocation/{SourceLocationName}/liveSources',
    params,
    keyArgs,
  ] as const
}

export function getSourceLocationSourceLocationNameLiveSourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['liveSources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['liveSources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  options?: Parameters<ReturnType<typeof client.sourceLocation>['liveSources']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['liveSources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSourceLocationSourceLocationNameLiveSourcesQueryKey>
  >({
    queryKey: getSourceLocationSourceLocationNameLiveSourcesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sourceLocation(params)
        .liveSources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSourceLocationSourceLocationNameLiveSources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['liveSources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['liveSources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['liveSources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSourceLocationSourceLocationNameLiveSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sourceLocation>['liveSources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSourceLocationSourceLocationNameLiveSourcesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSourceLocationSourceLocationNameLiveSources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['liveSources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['liveSources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['liveSources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSourceLocationSourceLocationNameLiveSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sourceLocation>['liveSources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSourceLocationSourceLocationNameLiveSourcesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPlaybackConfigurationsQueryKey(
  options?: Parameters<typeof client.playbackConfigurations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['playbackConfigurations', '/playbackConfigurations', keyArgs] as const
}

export function getPlaybackConfigurationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.playbackConfigurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.playbackConfigurations.get>>['error'], null>,
>(options?: Parameters<typeof client.playbackConfigurations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.playbackConfigurations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlaybackConfigurationsQueryKey>
  >({
    queryKey: getPlaybackConfigurationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.playbackConfigurations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePlaybackConfigurations<
  TData = Extract<
    Awaited<ReturnType<typeof client.playbackConfigurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.playbackConfigurations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.playbackConfigurations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlaybackConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.playbackConfigurations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPlaybackConfigurationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlaybackConfigurations<
  TData = Extract<
    Awaited<ReturnType<typeof client.playbackConfigurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.playbackConfigurations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.playbackConfigurations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlaybackConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.playbackConfigurations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPlaybackConfigurationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPrefetchSchedulePlaybackConfigurationNameMutationKey() {
  return ['prefetchSchedule', '/prefetchSchedule/{PlaybackConfigurationName}', 'POST'] as const
}

export function getPostPrefetchSchedulePlaybackConfigurationNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prefetchSchedule>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prefetchSchedule>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prefetchSchedule>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.prefetchSchedule>['post']>[0]
      options?: Parameters<ReturnType<typeof client.prefetchSchedule>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPrefetchSchedulePlaybackConfigurationNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prefetchSchedule(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPrefetchSchedulePlaybackConfigurationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prefetchSchedule>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prefetchSchedule>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prefetchSchedule>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.prefetchSchedule>['post']>[0]
          options?: Parameters<ReturnType<typeof client.prefetchSchedule>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPrefetchSchedulePlaybackConfigurationNameMutationOptions<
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

export function getSourceLocationsQueryKey(
  options?: Parameters<typeof client.sourceLocations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sourceLocations', '/sourceLocations', keyArgs] as const
}

export function getSourceLocationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sourceLocations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sourceLocations.get>>['error'], null>,
>(options?: Parameters<typeof client.sourceLocations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sourceLocations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSourceLocationsQueryKey>
  >({
    queryKey: getSourceLocationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sourceLocations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSourceLocations<
  TData = Extract<Awaited<ReturnType<typeof client.sourceLocations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sourceLocations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sourceLocations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSourceLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sourceLocations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSourceLocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSourceLocations<
  TData = Extract<Awaited<ReturnType<typeof client.sourceLocations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sourceLocations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sourceLocations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSourceLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sourceLocations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSourceLocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{ResourceArn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{ResourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSourceLocationSourceLocationNameVodSourcesQueryKey(
  params: Parameters<typeof client.sourceLocation>[0],
  options?: Parameters<ReturnType<typeof client.sourceLocation>['vodSources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sourceLocation',
    '/sourceLocation/{SourceLocationName}/vodSources',
    params,
    keyArgs,
  ] as const
}

export function getSourceLocationSourceLocationNameVodSourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['vodSources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['vodSources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  options?: Parameters<ReturnType<typeof client.sourceLocation>['vodSources']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['vodSources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSourceLocationSourceLocationNameVodSourcesQueryKey>
  >({
    queryKey: getSourceLocationSourceLocationNameVodSourcesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sourceLocation(params)
        .vodSources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSourceLocationSourceLocationNameVodSources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['vodSources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['vodSources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['vodSources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSourceLocationSourceLocationNameVodSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sourceLocation>['vodSources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSourceLocationSourceLocationNameVodSourcesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSourceLocationSourceLocationNameVodSources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['vodSources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['vodSources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['vodSources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSourceLocationSourceLocationNameVodSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sourceLocation>['vodSources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSourceLocationSourceLocationNameVodSourcesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutPlaybackConfigurationMutationKey() {
  return ['playbackConfiguration', '/playbackConfiguration', 'PUT'] as const
}

export function getPutPlaybackConfigurationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.playbackConfiguration.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.playbackConfiguration.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.playbackConfiguration.put>[0]
      options?: Parameters<typeof client.playbackConfiguration.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPlaybackConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.playbackConfiguration.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPlaybackConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.playbackConfiguration.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.playbackConfiguration.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.playbackConfiguration.put>[0]
          options?: Parameters<typeof client.playbackConfiguration.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPlaybackConfigurationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutChannelChannelNameStartMutationKey() {
  return ['channel', '/channel/{ChannelName}/start', 'PUT'] as const
}

export function getPutChannelChannelNameStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channel>['start']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channel>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channel>['start']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.channel>['start']['put']>[0]
      options?: Parameters<ReturnType<typeof client.channel>['start']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelChannelNameStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel(params).start.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChannelChannelNameStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channel>['start']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channel>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channel>['start']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.channel>['start']['put']>[0]
          options?: Parameters<ReturnType<typeof client.channel>['start']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutChannelChannelNameStartMutationOptions<TError, TOnMutateResult>(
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

export function getPutChannelChannelNameStopMutationKey() {
  return ['channel', '/channel/{ChannelName}/stop', 'PUT'] as const
}

export function getPutChannelChannelNameStopMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channel>['stop']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channel>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channel>['stop']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.channel>['stop']['put']>[0]
      options?: Parameters<ReturnType<typeof client.channel>['stop']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelChannelNameStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel(params).stop.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChannelChannelNameStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channel>['stop']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channel>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channel>['stop']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.channel>['stop']['put']>[0]
          options?: Parameters<ReturnType<typeof client.channel>['stop']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutChannelChannelNameStopMutationOptions<TError, TOnMutateResult>(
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
