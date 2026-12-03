import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPutConfigureLogsChannelKey() {
  return ['configureLogs', '/configureLogs/channel', 'PUT'] as const
}

export function usePutConfigureLogsChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.configureLogs.channel.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.configureLogs.channel.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.configureLogs.channel.put>[0]
      options?: Parameters<typeof client.configureLogs.channel.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutConfigureLogsChannelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.configureLogs.channel.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.configureLogs.channel.put>[0]
        options?: Parameters<typeof client.configureLogs.channel.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.configureLogs.channel.put>[0]
            options?: Parameters<typeof client.configureLogs.channel.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.configureLogs.channel.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutConfigureLogsPlaybackConfigurationKey() {
  return ['configureLogs', '/configureLogs/playbackConfiguration', 'PUT'] as const
}

export function usePutConfigureLogsPlaybackConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.configureLogs.playbackConfiguration.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.configureLogs.playbackConfiguration.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.configureLogs.playbackConfiguration.put>[0]
      options?: Parameters<typeof client.configureLogs.playbackConfiguration.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutConfigureLogsPlaybackConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.configureLogs.playbackConfiguration.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.configureLogs.playbackConfiguration.put>[0]
        options?: Parameters<typeof client.configureLogs.playbackConfiguration.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.configureLogs.playbackConfiguration.put>[0]
            options?: Parameters<typeof client.configureLogs.playbackConfiguration.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.configureLogs.playbackConfiguration.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChannelChannelNameKey(params: Parameters<typeof client.channel>[0]) {
  return ['channel', '/channel/{ChannelName}', params] as const
}

export function useGetChannelChannelName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.channel>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.channel>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelChannelNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channel(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChannelChannelName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.channel>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.channel>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelChannelNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channel(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutChannelChannelNameKey() {
  return ['channel', '/channel/{ChannelName}', 'PUT'] as const
}

export function usePutChannelChannelName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channel>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.channel>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channel>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.channel>['put']>[0]
        options?: Parameters<ReturnType<typeof client.channel>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutChannelChannelNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channel>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.channel>['put']>[0]
        options?: Parameters<ReturnType<typeof client.channel>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.channel>['put']>[0]
            options?: Parameters<ReturnType<typeof client.channel>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.channel(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChannelChannelNameKey() {
  return ['channel', '/channel/{ChannelName}', 'POST'] as const
}

export function usePostChannelChannelName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channel>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.channel>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channel>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.channel>['post']>[0]
        options?: Parameters<ReturnType<typeof client.channel>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelChannelNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channel>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.channel>['post']>[0]
        options?: Parameters<ReturnType<typeof client.channel>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.channel>['post']>[0]
            options?: Parameters<ReturnType<typeof client.channel>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.channel(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteChannelChannelNameKey() {
  return ['channel', '/channel/{ChannelName}', 'DELETE'] as const
}

export function useDeleteChannelChannelName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channel>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.channel>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channel>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.channel>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.channel>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteChannelChannelNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channel>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.channel>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.channel>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.channel>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.channel>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.channel(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSourceLocationSourceLocationNameLiveSourceLiveSourceNameKey(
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

export function useGetSourceLocationSourceLocationNameLiveSourceLiveSourceName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSourceLocationSourceLocationNameLiveSourceLiveSourceNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .sourceLocation(params)
          .liveSource(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSourceLocationSourceLocationNameLiveSourceLiveSourceName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSourceLocationSourceLocationNameLiveSourceLiveSourceNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .sourceLocation(params)
          .liveSource(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSourceLocationSourceLocationNameLiveSourceLiveSourceNameKey() {
  return [
    'sourceLocation',
    '/sourceLocation/{SourceLocationName}/liveSource/{LiveSourceName}',
    'PUT',
  ] as const
}

export function usePutSourceLocationSourceLocationNameLiveSourceLiveSourceName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  params2: Parameters<ReturnType<typeof client.sourceLocation>['liveSource']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSourceLocationSourceLocationNameLiveSourceLiveSourceNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sourceLocation(params)
          .liveSource(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSourceLocationSourceLocationNameLiveSourceLiveSourceNameKey() {
  return [
    'sourceLocation',
    '/sourceLocation/{SourceLocationName}/liveSource/{LiveSourceName}',
    'POST',
  ] as const
}

export function usePostSourceLocationSourceLocationNameLiveSourceLiveSourceName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  params2: Parameters<ReturnType<typeof client.sourceLocation>['liveSource']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSourceLocationSourceLocationNameLiveSourceLiveSourceNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sourceLocation(params)
          .liveSource(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSourceLocationSourceLocationNameLiveSourceLiveSourceNameKey() {
  return [
    'sourceLocation',
    '/sourceLocation/{SourceLocationName}/liveSource/{LiveSourceName}',
    'DELETE',
  ] as const
}

export function useDeleteSourceLocationSourceLocationNameLiveSourceLiveSourceName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  params2: Parameters<ReturnType<typeof client.sourceLocation>['liveSource']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSourceLocationSourceLocationNameLiveSourceLiveSourceNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sourceLocation>['liveSource']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sourceLocation(params)
          .liveSource(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPrefetchSchedulePlaybackConfigurationNameNameKey(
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

export function useGetPrefetchSchedulePlaybackConfigurationNameName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prefetchSchedule>[0],
  params2: Parameters<ReturnType<typeof client.prefetchSchedule>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.prefetchSchedule>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPrefetchSchedulePlaybackConfigurationNameNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prefetchSchedule(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPrefetchSchedulePlaybackConfigurationNameName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prefetchSchedule>[0],
  params2: Parameters<ReturnType<typeof client.prefetchSchedule>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.prefetchSchedule>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPrefetchSchedulePlaybackConfigurationNameNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prefetchSchedule(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPrefetchSchedulePlaybackConfigurationNameNameKey() {
  return [
    'prefetchSchedule',
    '/prefetchSchedule/{PlaybackConfigurationName}/{Name}',
    'POST',
  ] as const
}

export function usePostPrefetchSchedulePlaybackConfigurationNameName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prefetchSchedule>[0],
  params2: Parameters<ReturnType<typeof client.prefetchSchedule>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.prefetchSchedule>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.prefetchSchedule>>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPrefetchSchedulePlaybackConfigurationNameNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.prefetchSchedule>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.prefetchSchedule>>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.prefetchSchedule>>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.prefetchSchedule>>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .prefetchSchedule(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePrefetchSchedulePlaybackConfigurationNameNameKey() {
  return [
    'prefetchSchedule',
    '/prefetchSchedule/{PlaybackConfigurationName}/{Name}',
    'DELETE',
  ] as const
}

export function useDeletePrefetchSchedulePlaybackConfigurationNameName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prefetchSchedule>[0],
  params2: Parameters<ReturnType<typeof client.prefetchSchedule>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.prefetchSchedule>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.prefetchSchedule>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePrefetchSchedulePlaybackConfigurationNameNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.prefetchSchedule>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.prefetchSchedule>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.prefetchSchedule>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.prefetchSchedule>>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.prefetchSchedule>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .prefetchSchedule(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChannelChannelNameProgramProgramNameKey(
  params: Parameters<typeof client.channel>[0],
  params2: Parameters<ReturnType<typeof client.channel>['program']>[0],
) {
  return ['channel', '/channel/{ChannelName}/program/{ProgramName}', params, params2] as const
}

export function useGetChannelChannelNameProgramProgramName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channel>[0],
  params2: Parameters<ReturnType<typeof client.channel>['program']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelChannelNameProgramProgramNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channel(params).program(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChannelChannelNameProgramProgramName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channel>[0],
  params2: Parameters<ReturnType<typeof client.channel>['program']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelChannelNameProgramProgramNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channel(params).program(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutChannelChannelNameProgramProgramNameKey() {
  return ['channel', '/channel/{ChannelName}/program/{ProgramName}', 'PUT'] as const
}

export function usePutChannelChannelNameProgramProgramName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channel>[0],
  params2: Parameters<ReturnType<typeof client.channel>['program']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutChannelChannelNameProgramProgramNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .channel(params)
          .program(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChannelChannelNameProgramProgramNameKey() {
  return ['channel', '/channel/{ChannelName}/program/{ProgramName}', 'POST'] as const
}

export function usePostChannelChannelNameProgramProgramName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channel>[0],
  params2: Parameters<ReturnType<typeof client.channel>['program']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelChannelNameProgramProgramNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.channel>['program']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .channel(params)
          .program(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteChannelChannelNameProgramProgramNameKey() {
  return ['channel', '/channel/{ChannelName}/program/{ProgramName}', 'DELETE'] as const
}

export function useDeleteChannelChannelNameProgramProgramName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.channel>[0],
  params2: Parameters<ReturnType<typeof client.channel>['program']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteChannelChannelNameProgramProgramNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channel>['program']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.channel>['program']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.channel>['program']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .channel(params)
          .program(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSourceLocationSourceLocationNameKey(
  params: Parameters<typeof client.sourceLocation>[0],
) {
  return ['sourceLocation', '/sourceLocation/{SourceLocationName}', params] as const
}

export function useGetSourceLocationSourceLocationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sourceLocation>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSourceLocationSourceLocationNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sourceLocation(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSourceLocationSourceLocationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sourceLocation>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSourceLocationSourceLocationNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sourceLocation(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSourceLocationSourceLocationNameKey() {
  return ['sourceLocation', '/sourceLocation/{SourceLocationName}', 'PUT'] as const
}

export function usePutSourceLocationSourceLocationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sourceLocation>['put']>[0]
        options?: Parameters<ReturnType<typeof client.sourceLocation>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSourceLocationSourceLocationNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sourceLocation>['put']>[0]
        options?: Parameters<ReturnType<typeof client.sourceLocation>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sourceLocation>['put']>[0]
            options?: Parameters<ReturnType<typeof client.sourceLocation>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sourceLocation(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSourceLocationSourceLocationNameKey() {
  return ['sourceLocation', '/sourceLocation/{SourceLocationName}', 'POST'] as const
}

export function usePostSourceLocationSourceLocationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sourceLocation>['post']>[0]
        options?: Parameters<ReturnType<typeof client.sourceLocation>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSourceLocationSourceLocationNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sourceLocation>['post']>[0]
        options?: Parameters<ReturnType<typeof client.sourceLocation>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sourceLocation>['post']>[0]
            options?: Parameters<ReturnType<typeof client.sourceLocation>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sourceLocation(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSourceLocationSourceLocationNameKey() {
  return ['sourceLocation', '/sourceLocation/{SourceLocationName}', 'DELETE'] as const
}

export function useDeleteSourceLocationSourceLocationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sourceLocation>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sourceLocation>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSourceLocationSourceLocationNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sourceLocation>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sourceLocation>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sourceLocation>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sourceLocation>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sourceLocation(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSourceLocationSourceLocationNameVodSourceVodSourceNameKey(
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

export function useGetSourceLocationSourceLocationNameVodSourceVodSourceName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSourceLocationSourceLocationNameVodSourceVodSourceNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .sourceLocation(params)
          .vodSource(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSourceLocationSourceLocationNameVodSourceVodSourceName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSourceLocationSourceLocationNameVodSourceVodSourceNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .sourceLocation(params)
          .vodSource(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSourceLocationSourceLocationNameVodSourceVodSourceNameKey() {
  return [
    'sourceLocation',
    '/sourceLocation/{SourceLocationName}/vodSource/{VodSourceName}',
    'PUT',
  ] as const
}

export function usePutSourceLocationSourceLocationNameVodSourceVodSourceName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  params2: Parameters<ReturnType<typeof client.sourceLocation>['vodSource']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSourceLocationSourceLocationNameVodSourceVodSourceNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sourceLocation(params)
          .vodSource(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSourceLocationSourceLocationNameVodSourceVodSourceNameKey() {
  return [
    'sourceLocation',
    '/sourceLocation/{SourceLocationName}/vodSource/{VodSourceName}',
    'POST',
  ] as const
}

export function usePostSourceLocationSourceLocationNameVodSourceVodSourceName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  params2: Parameters<ReturnType<typeof client.sourceLocation>['vodSource']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSourceLocationSourceLocationNameVodSourceVodSourceNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sourceLocation(params)
          .vodSource(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSourceLocationSourceLocationNameVodSourceVodSourceNameKey() {
  return [
    'sourceLocation',
    '/sourceLocation/{SourceLocationName}/vodSource/{VodSourceName}',
    'DELETE',
  ] as const
}

export function useDeleteSourceLocationSourceLocationNameVodSourceVodSourceName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  params2: Parameters<ReturnType<typeof client.sourceLocation>['vodSource']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSourceLocationSourceLocationNameVodSourceVodSourceNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sourceLocation>['vodSource']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sourceLocation(params)
          .vodSource(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChannelChannelNamePolicyKey(params: Parameters<typeof client.channel>[0]) {
  return ['channel', '/channel/{ChannelName}/policy', params] as const
}

export function useGetChannelChannelNamePolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channel>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.channel>['policy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelChannelNamePolicyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channel(params).policy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChannelChannelNamePolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channel>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.channel>['policy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelChannelNamePolicyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channel(params).policy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutChannelChannelNamePolicyKey() {
  return ['channel', '/channel/{ChannelName}/policy', 'PUT'] as const
}

export function usePutChannelChannelNamePolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channel>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.channel>['policy']['put']>[0]
        options?: Parameters<ReturnType<typeof client.channel>['policy']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutChannelChannelNamePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.channel>['policy']['put']>[0]
        options?: Parameters<ReturnType<typeof client.channel>['policy']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.channel>['policy']['put']>[0]
            options?: Parameters<ReturnType<typeof client.channel>['policy']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.channel(params).policy.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteChannelChannelNamePolicyKey() {
  return ['channel', '/channel/{ChannelName}/policy', 'DELETE'] as const
}

export function useDeleteChannelChannelNamePolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channel>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.channel>['policy']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.channel>['policy']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteChannelChannelNamePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channel>['policy']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.channel>['policy']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.channel>['policy']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.channel>['policy']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.channel>['policy']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.channel(params).policy.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPlaybackConfigurationNameKey(
  params: Parameters<typeof client.playbackConfiguration>[0],
) {
  return ['playbackConfiguration', '/playbackConfiguration/{Name}', params] as const
}

export function useGetPlaybackConfigurationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.playbackConfiguration>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.playbackConfiguration>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.playbackConfiguration>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.playbackConfiguration>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlaybackConfigurationNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.playbackConfiguration>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.playbackConfiguration(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPlaybackConfigurationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.playbackConfiguration>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.playbackConfiguration>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.playbackConfiguration>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.playbackConfiguration>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlaybackConfigurationNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.playbackConfiguration>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.playbackConfiguration(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePlaybackConfigurationNameKey() {
  return ['playbackConfiguration', '/playbackConfiguration/{Name}', 'DELETE'] as const
}

export function useDeletePlaybackConfigurationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.playbackConfiguration>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.playbackConfiguration>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.playbackConfiguration>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.playbackConfiguration>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.playbackConfiguration>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePlaybackConfigurationNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.playbackConfiguration>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.playbackConfiguration>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.playbackConfiguration>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.playbackConfiguration>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.playbackConfiguration>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .playbackConfiguration(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChannelChannelNameScheduleKey(
  params: Parameters<typeof client.channel>[0],
  options?: Parameters<ReturnType<typeof client.channel>['schedule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channel', '/channel/{ChannelName}/schedule', params, keyArgs] as const
}

export function useGetChannelChannelNameSchedule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channel>['schedule']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channel>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channel>['schedule']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.channel>['schedule']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelChannelNameScheduleKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channel>['schedule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channel(params).schedule.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChannelChannelNameSchedule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channel>['schedule']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channel>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channel>['schedule']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.channel>['schedule']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelChannelNameScheduleKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channel>['schedule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channel(params).schedule.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAlertsResourceArnKey(
  options: Parameters<(typeof client)['alerts#resourceArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['alerts#resourceArn', '/alerts#resourceArn', keyArgs] as const
}

export function useGetAlertsResourceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['alerts#resourceArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['alerts#resourceArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['alerts#resourceArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAlertsResourceArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['alerts#resourceArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['alerts#resourceArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAlertsResourceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['alerts#resourceArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['alerts#resourceArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['alerts#resourceArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAlertsResourceArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['alerts#resourceArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['alerts#resourceArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChannelsKey(options?: Parameters<typeof client.channels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels', keyArgs] as const
}

export function useGetChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSourceLocationSourceLocationNameLiveSourcesKey(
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

export function useGetSourceLocationSourceLocationNameLiveSources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['liveSources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['liveSources']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sourceLocation>['liveSources']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSourceLocationSourceLocationNameLiveSourcesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['liveSources']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sourceLocation(params).liveSources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSourceLocationSourceLocationNameLiveSources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['liveSources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['liveSources']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sourceLocation>['liveSources']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSourceLocationSourceLocationNameLiveSourcesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['liveSources']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sourceLocation(params).liveSources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPlaybackConfigurationsKey(
  options?: Parameters<typeof client.playbackConfigurations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['playbackConfigurations', '/playbackConfigurations', keyArgs] as const
}

export function useGetPlaybackConfigurations<
  TError = Exclude<Awaited<ReturnType<typeof client.playbackConfigurations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.playbackConfigurations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.playbackConfigurations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlaybackConfigurationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.playbackConfigurations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.playbackConfigurations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPlaybackConfigurations<
  TError = Exclude<Awaited<ReturnType<typeof client.playbackConfigurations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.playbackConfigurations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.playbackConfigurations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlaybackConfigurationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.playbackConfigurations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.playbackConfigurations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPrefetchSchedulePlaybackConfigurationNameKey() {
  return ['prefetchSchedule', '/prefetchSchedule/{PlaybackConfigurationName}', 'POST'] as const
}

export function usePostPrefetchSchedulePlaybackConfigurationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prefetchSchedule>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prefetchSchedule>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prefetchSchedule>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prefetchSchedule>['post']>[0]
        options?: Parameters<ReturnType<typeof client.prefetchSchedule>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPrefetchSchedulePlaybackConfigurationNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prefetchSchedule>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prefetchSchedule>['post']>[0]
        options?: Parameters<ReturnType<typeof client.prefetchSchedule>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.prefetchSchedule>['post']>[0]
            options?: Parameters<ReturnType<typeof client.prefetchSchedule>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.prefetchSchedule(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSourceLocationsKey(
  options?: Parameters<typeof client.sourceLocations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sourceLocations', '/sourceLocations', keyArgs] as const
}

export function useGetSourceLocations<
  TError = Exclude<Awaited<ReturnType<typeof client.sourceLocations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sourceLocations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sourceLocations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSourceLocationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sourceLocations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sourceLocations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSourceLocations<
  TError = Exclude<Awaited<ReturnType<typeof client.sourceLocations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sourceLocations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sourceLocations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSourceLocationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sourceLocations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sourceLocations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagsResourceArnKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{ResourceArn}', params] as const
}

export function useGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagsResourceArnKey() {
  return ['tags', '/tags/{ResourceArn}', 'POST'] as const
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSourceLocationSourceLocationNameVodSourcesKey(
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

export function useGetSourceLocationSourceLocationNameVodSources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['vodSources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['vodSources']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sourceLocation>['vodSources']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSourceLocationSourceLocationNameVodSourcesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['vodSources']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sourceLocation(params).vodSources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSourceLocationSourceLocationNameVodSources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['vodSources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sourceLocation>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['vodSources']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sourceLocation>['vodSources']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSourceLocationSourceLocationNameVodSourcesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sourceLocation>['vodSources']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sourceLocation(params).vodSources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPlaybackConfigurationKey() {
  return ['playbackConfiguration', '/playbackConfiguration', 'PUT'] as const
}

export function usePutPlaybackConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.playbackConfiguration.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.playbackConfiguration.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.playbackConfiguration.put>[0]
      options?: Parameters<typeof client.playbackConfiguration.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPlaybackConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.playbackConfiguration.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.playbackConfiguration.put>[0]
        options?: Parameters<typeof client.playbackConfiguration.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.playbackConfiguration.put>[0]
            options?: Parameters<typeof client.playbackConfiguration.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.playbackConfiguration.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutChannelChannelNameStartKey() {
  return ['channel', '/channel/{ChannelName}/start', 'PUT'] as const
}

export function usePutChannelChannelNameStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channel>['start']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channel>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channel>['start']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.channel>['start']['put']>[0]
        options?: Parameters<ReturnType<typeof client.channel>['start']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutChannelChannelNameStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channel>['start']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.channel>['start']['put']>[0]
        options?: Parameters<ReturnType<typeof client.channel>['start']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.channel>['start']['put']>[0]
            options?: Parameters<ReturnType<typeof client.channel>['start']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.channel(params).start.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutChannelChannelNameStopKey() {
  return ['channel', '/channel/{ChannelName}/stop', 'PUT'] as const
}

export function usePutChannelChannelNameStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channel>['stop']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channel>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channel>['stop']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.channel>['stop']['put']>[0]
        options?: Parameters<ReturnType<typeof client.channel>['stop']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutChannelChannelNameStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channel>['stop']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.channel>['stop']['put']>[0]
        options?: Parameters<ReturnType<typeof client.channel>['stop']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.channel>['stop']['put']>[0]
            options?: Parameters<ReturnType<typeof client.channel>['stop']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.channel(params).stop.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
