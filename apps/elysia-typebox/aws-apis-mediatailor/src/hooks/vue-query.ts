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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getChannelChannelNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>,
) {
  return ['channel', '/channel/{ChannelName}', toValue(params)] as const
}

export function getChannelChannelNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>,
  options?: Parameters<ReturnType<typeof client.channel>['get']>[0],
) {
  return {
    queryKey: computed(() => getChannelChannelNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .channel(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChannelChannelName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChannelChannelNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channel>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChannelChannelNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .channel(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutChannelChannelNameMutationKey() {
  return ['channel', '/channel/{ChannelName}', 'PUT'] as const
}

export function getPutChannelChannelNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channel>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>) {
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
      const { data, error } = await client.channel(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChannelChannelName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channel>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>) {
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
      const { data, error } = await client.channel(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelChannelName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channel>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>) {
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
      const { data, error } = await client.channel(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChannelChannelName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channel>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sourceLocation>['liveSource']>[0]>,
) {
  return [
    'sourceLocation',
    '/sourceLocation/{SourceLocationName}/liveSource/{LiveSourceName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSourceLocationSourceLocationNameLiveSourceLiveSourceNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sourceLocation>['liveSource']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSourceLocationSourceLocationNameLiveSourceLiveSourceNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sourceLocation(toValue(params))
        .liveSource(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sourceLocation>['liveSource']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSourceLocationSourceLocationNameLiveSourceLiveSourceNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSourceLocationSourceLocationNameLiveSourceLiveSourceNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sourceLocation(toValue(params))
          .liveSource(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sourceLocation>['liveSource']>[0]>,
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
        .sourceLocation(toValue(params))
        .liveSource(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sourceLocation>['liveSource']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sourceLocation>['liveSource']>[0]>,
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
        .sourceLocation(toValue(params))
        .liveSource(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sourceLocation>['liveSource']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sourceLocation>['liveSource']>[0]>,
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
        .sourceLocation(toValue(params))
        .liveSource(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sourceLocation>['liveSource']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['delete']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.prefetchSchedule>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.prefetchSchedule>>[0]>,
) {
  return [
    'prefetchSchedule',
    '/prefetchSchedule/{PlaybackConfigurationName}/{Name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getPrefetchSchedulePlaybackConfigurationNameNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.prefetchSchedule>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.prefetchSchedule>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.prefetchSchedule>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getPrefetchSchedulePlaybackConfigurationNameNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .prefetchSchedule(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.prefetchSchedule>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.prefetchSchedule>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPrefetchSchedulePlaybackConfigurationNameNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getPrefetchSchedulePlaybackConfigurationNameNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .prefetchSchedule(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.prefetchSchedule>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.prefetchSchedule>>[0]>,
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
      const { data, error } = await client
        .prefetchSchedule(toValue(params))(toValue(params2))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.prefetchSchedule>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.prefetchSchedule>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.prefetchSchedule>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.prefetchSchedule>>[0]>,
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
      const { data, error } = await client
        .prefetchSchedule(toValue(params))(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.prefetchSchedule>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.prefetchSchedule>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.prefetchSchedule>>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.prefetchSchedule>>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channel>['program']>[0]>,
) {
  return [
    'channel',
    '/channel/{ChannelName}/program/{ProgramName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getChannelChannelNameProgramProgramNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channel>['program']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['get']>[0],
) {
  return {
    queryKey: computed(() => getChannelChannelNameProgramProgramNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .channel(toValue(params))
        .program(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channel>['program']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChannelChannelNameProgramProgramNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getChannelChannelNameProgramProgramNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .channel(toValue(params))
          .program(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channel>['program']>[0]>,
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
      const { data, error } = await client
        .channel(toValue(params))
        .program(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channel>['program']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channel>['program']>[0]>,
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
      const { data, error } = await client
        .channel(toValue(params))
        .program(toValue(params2))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channel>['program']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.channel>['program']>['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channel>['program']>[0]>,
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
      const { data, error } = await client
        .channel(toValue(params))
        .program(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.channel>['program']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
) {
  return ['sourceLocation', '/sourceLocation/{SourceLocationName}', toValue(params)] as const
}

export function getSourceLocationSourceLocationNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  options?: Parameters<ReturnType<typeof client.sourceLocation>['get']>[0],
) {
  return {
    queryKey: computed(() => getSourceLocationSourceLocationNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sourceLocation(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSourceLocationSourceLocationNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSourceLocationSourceLocationNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sourceLocation(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>) {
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
      const { data, error } = await client.sourceLocation(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>) {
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
      const { data, error } = await client.sourceLocation(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>) {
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
      const { data, error } = await client.sourceLocation(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sourceLocation>['vodSource']>[0]>,
) {
  return [
    'sourceLocation',
    '/sourceLocation/{SourceLocationName}/vodSource/{VodSourceName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSourceLocationSourceLocationNameVodSourceVodSourceNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sourceLocation>['vodSource']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getSourceLocationSourceLocationNameVodSourceVodSourceNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sourceLocation(toValue(params))
        .vodSource(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sourceLocation>['vodSource']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSourceLocationSourceLocationNameVodSourceVodSourceNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSourceLocationSourceLocationNameVodSourceVodSourceNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sourceLocation(toValue(params))
          .vodSource(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sourceLocation>['vodSource']>[0]>,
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
        .sourceLocation(toValue(params))
        .vodSource(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sourceLocation>['vodSource']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sourceLocation>['vodSource']>[0]>,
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
        .sourceLocation(toValue(params))
        .vodSource(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sourceLocation>['vodSource']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sourceLocation>['vodSource']>[0]>,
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
        .sourceLocation(toValue(params))
        .vodSource(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sourceLocation>['vodSource']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['delete']
              >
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
        { mutationFn?: unknown }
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

export function getChannelChannelNamePolicyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>,
) {
  return ['channel', '/channel/{ChannelName}/policy', toValue(params)] as const
}

export function getChannelChannelNamePolicyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>,
  options?: Parameters<ReturnType<typeof client.channel>['policy']['get']>[0],
) {
  return {
    queryKey: computed(() => getChannelChannelNamePolicyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .channel(toValue(params))
        .policy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChannelChannelNamePolicyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getChannelChannelNamePolicyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .channel(toValue(params))
          .policy.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>) {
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
      const { data, error } = await client.channel(toValue(params)).policy.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>) {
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
      const { data, error } = await client.channel(toValue(params)).policy.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.playbackConfiguration>[0]>,
) {
  return ['playbackConfiguration', '/playbackConfiguration/{Name}', toValue(params)] as const
}

export function getPlaybackConfigurationNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.playbackConfiguration>[0]>,
  options?: Parameters<ReturnType<typeof client.playbackConfiguration>['get']>[0],
) {
  return {
    queryKey: computed(() => getPlaybackConfigurationNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .playbackConfiguration(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.playbackConfiguration>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.playbackConfiguration>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.playbackConfiguration>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlaybackConfigurationNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPlaybackConfigurationNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .playbackConfiguration(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.playbackConfiguration>[0]>) {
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
      const { data, error } = await client
        .playbackConfiguration(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.playbackConfiguration>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>,
  options?: Parameters<ReturnType<typeof client.channel>['schedule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channel', '/channel/{ChannelName}/schedule', toValue(params), keyArgs] as const
}

export function getChannelChannelNameScheduleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>,
  options?: Parameters<ReturnType<typeof client.channel>['schedule']['get']>[0],
) {
  return {
    queryKey: computed(() => getChannelChannelNameScheduleQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .channel(toValue(params))
        .schedule.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channel>['schedule']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channel>['schedule']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChannelChannelNameScheduleQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getChannelChannelNameScheduleQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .channel(toValue(params))
          .schedule.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getAlertsResourceArnQueryOptions(
  options: Parameters<(typeof client)['alerts#resourceArn']['get']>[0],
) {
  return {
    queryKey: getAlertsResourceArnQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['alerts#resourceArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['alerts#resourceArn']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['alerts#resourceArn']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAlertsResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['alerts#resourceArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAlertsResourceArnQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['alerts#resourceArn'].get({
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

export function getChannelsQueryKey(options?: Parameters<typeof client.channels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels', keyArgs] as const
}

export function getChannelsQueryOptions(options?: Parameters<typeof client.channels.get>[0]) {
  return {
    queryKey: getChannelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.channels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChannels<
  TData = Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
          ReturnType<typeof getChannelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChannelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.channels.get({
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

export function getSourceLocationSourceLocationNameLiveSourcesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  options?: Parameters<ReturnType<typeof client.sourceLocation>['liveSources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sourceLocation',
    '/sourceLocation/{SourceLocationName}/liveSources',
    toValue(params),
    keyArgs,
  ] as const
}

export function getSourceLocationSourceLocationNameLiveSourcesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  options?: Parameters<ReturnType<typeof client.sourceLocation>['liveSources']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getSourceLocationSourceLocationNameLiveSourcesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sourceLocation(toValue(params))
        .liveSources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['liveSources']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['liveSources']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSourceLocationSourceLocationNameLiveSourcesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSourceLocationSourceLocationNameLiveSourcesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sourceLocation(toValue(params))
          .liveSources.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getPlaybackConfigurationsQueryOptions(
  options?: Parameters<typeof client.playbackConfigurations.get>[0],
) {
  return {
    queryKey: getPlaybackConfigurationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.playbackConfigurations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.playbackConfigurations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.playbackConfigurations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlaybackConfigurationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.playbackConfigurations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlaybackConfigurationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.playbackConfigurations.get({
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

export function getPostPrefetchSchedulePlaybackConfigurationNameMutationKey() {
  return ['prefetchSchedule', '/prefetchSchedule/{PlaybackConfigurationName}', 'POST'] as const
}

export function getPostPrefetchSchedulePlaybackConfigurationNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prefetchSchedule>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.prefetchSchedule>[0]>) {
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
      const { data, error } = await client.prefetchSchedule(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.prefetchSchedule>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getSourceLocationsQueryOptions(
  options?: Parameters<typeof client.sourceLocations.get>[0],
) {
  return {
    queryKey: getSourceLocationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sourceLocations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSourceLocations<
  TData = Extract<Awaited<ReturnType<typeof client.sourceLocations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sourceLocations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sourceLocations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sourceLocations.get>>, { error: null }>['data'],
          ReturnType<typeof getSourceLocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sourceLocations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSourceLocationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sourceLocations.get({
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

export function getTagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
) {
  return ['tags', '/tags/{ResourceArn}', toValue(params)] as const
}

export function getTagsResourceArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsResourceArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsResourceArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{ResourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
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
      const { data, error } = await client.tags(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  options?: Parameters<ReturnType<typeof client.sourceLocation>['vodSources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sourceLocation',
    '/sourceLocation/{SourceLocationName}/vodSources',
    toValue(params),
    keyArgs,
  ] as const
}

export function getSourceLocationSourceLocationNameVodSourcesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  options?: Parameters<ReturnType<typeof client.sourceLocation>['vodSources']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getSourceLocationSourceLocationNameVodSourcesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sourceLocation(toValue(params))
        .vodSources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sourceLocation>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['vodSources']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['vodSources']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSourceLocationSourceLocationNameVodSourcesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSourceLocationSourceLocationNameVodSourcesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sourceLocation(toValue(params))
          .vodSources.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>) {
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
      const { data, error } = await client.channel(toValue(params)).start.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>) {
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
      const { data, error } = await client.channel(toValue(params)).stop.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
