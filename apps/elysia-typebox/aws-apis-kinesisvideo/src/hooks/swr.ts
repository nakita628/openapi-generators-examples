import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getListTagsForResourceKey() {
  return ['ListTagsForResource'] as const
}

export function getTagResourceKey() {
  return ['TagResource'] as const
}

export function getUntagResourceKey() {
  return ['UntagResource'] as const
}

export function getCreateSignalingChannelKey() {
  return ['createSignalingChannel'] as const
}

export function getCreateStreamKey() {
  return ['createStream'] as const
}

export function getDeleteSignalingChannelKey() {
  return ['deleteSignalingChannel'] as const
}

export function getDeleteStreamKey() {
  return ['deleteStream'] as const
}

export function getDescribeEdgeConfigurationKey() {
  return ['describeEdgeConfiguration'] as const
}

export function getDescribeImageGenerationConfigurationKey() {
  return ['describeImageGenerationConfiguration'] as const
}

export function getDescribeMappedResourceConfigurationKey() {
  return ['describeMappedResourceConfiguration'] as const
}

export function getDescribeMediaStorageConfigurationKey() {
  return ['describeMediaStorageConfiguration'] as const
}

export function getDescribeNotificationConfigurationKey() {
  return ['describeNotificationConfiguration'] as const
}

export function getDescribeSignalingChannelKey() {
  return ['describeSignalingChannel'] as const
}

export function getDescribeStreamKey() {
  return ['describeStream'] as const
}

export function getGetDataEndpointKey() {
  return ['getDataEndpoint'] as const
}

export function getGetSignalingChannelEndpointKey() {
  return ['getSignalingChannelEndpoint'] as const
}

export function getListSignalingChannelsKey() {
  return ['listSignalingChannels'] as const
}

export function getListStreamsKey() {
  return ['listStreams'] as const
}

export function getListTagsForStreamKey() {
  return ['listTagsForStream'] as const
}

export function getStartEdgeConfigurationUpdateKey() {
  return ['startEdgeConfigurationUpdate'] as const
}

export function getTagStreamKey() {
  return ['tagStream'] as const
}

export function getUntagStreamKey() {
  return ['untagStream'] as const
}

export function getUpdateDataRetentionKey() {
  return ['updateDataRetention'] as const
}

export function getUpdateImageGenerationConfigurationKey() {
  return ['updateImageGenerationConfiguration'] as const
}

export function getUpdateMediaStorageConfigurationKey() {
  return ['updateMediaStorageConfiguration'] as const
}

export function getUpdateNotificationConfigurationKey() {
  return ['updateNotificationConfiguration'] as const
}

export function getUpdateSignalingChannelKey() {
  return ['updateSignalingChannel'] as const
}

export function getUpdateStreamKey() {
  return ['updateStream'] as const
}

export function getPostCreateSignalingChannelKey() {
  return ['createSignalingChannel', '/createSignalingChannel', 'POST'] as const
}

export function usePostCreateSignalingChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.createSignalingChannel.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.createSignalingChannel.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.createSignalingChannel.post>[0]
      options?: Parameters<typeof client.createSignalingChannel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateSignalingChannelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.createSignalingChannel.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.createSignalingChannel.post>[0]
        options?: Parameters<typeof client.createSignalingChannel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.createSignalingChannel.post>[0]
            options?: Parameters<typeof client.createSignalingChannel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createSignalingChannel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateStreamKey() {
  return ['createStream', '/createStream', 'POST'] as const
}

export function usePostCreateStream<
  TError = Exclude<Awaited<ReturnType<typeof client.createStream.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.createStream.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.createStream.post>[0]
      options?: Parameters<typeof client.createStream.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.createStream.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.createStream.post>[0]
        options?: Parameters<typeof client.createStream.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.createStream.post>[0]
            options?: Parameters<typeof client.createStream.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createStream.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteSignalingChannelKey() {
  return ['deleteSignalingChannel', '/deleteSignalingChannel', 'POST'] as const
}

export function usePostDeleteSignalingChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteSignalingChannel.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.deleteSignalingChannel.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.deleteSignalingChannel.post>[0]
      options?: Parameters<typeof client.deleteSignalingChannel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteSignalingChannelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.deleteSignalingChannel.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.deleteSignalingChannel.post>[0]
        options?: Parameters<typeof client.deleteSignalingChannel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.deleteSignalingChannel.post>[0]
            options?: Parameters<typeof client.deleteSignalingChannel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deleteSignalingChannel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteStreamKey() {
  return ['deleteStream', '/deleteStream', 'POST'] as const
}

export function usePostDeleteStream<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteStream.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.deleteStream.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.deleteStream.post>[0]
      options?: Parameters<typeof client.deleteStream.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.deleteStream.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.deleteStream.post>[0]
        options?: Parameters<typeof client.deleteStream.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.deleteStream.post>[0]
            options?: Parameters<typeof client.deleteStream.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deleteStream.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeEdgeConfigurationKey() {
  return ['describeEdgeConfiguration', '/describeEdgeConfiguration', 'POST'] as const
}

export function usePostDescribeEdgeConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeEdgeConfiguration.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.describeEdgeConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.describeEdgeConfiguration.post>[0]
      options?: Parameters<typeof client.describeEdgeConfiguration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeEdgeConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.describeEdgeConfiguration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.describeEdgeConfiguration.post>[0]
        options?: Parameters<typeof client.describeEdgeConfiguration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.describeEdgeConfiguration.post>[0]
            options?: Parameters<typeof client.describeEdgeConfiguration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.describeEdgeConfiguration.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeImageGenerationConfigurationKey() {
  return [
    'describeImageGenerationConfiguration',
    '/describeImageGenerationConfiguration',
    'POST',
  ] as const
}

export function usePostDescribeImageGenerationConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeImageGenerationConfiguration.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.describeImageGenerationConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.describeImageGenerationConfiguration.post>[0]
      options?: Parameters<typeof client.describeImageGenerationConfiguration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeImageGenerationConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.describeImageGenerationConfiguration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.describeImageGenerationConfiguration.post>[0]
        options?: Parameters<typeof client.describeImageGenerationConfiguration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.describeImageGenerationConfiguration.post>[0]
            options?: Parameters<typeof client.describeImageGenerationConfiguration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.describeImageGenerationConfiguration.post(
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

export function getPostDescribeMappedResourceConfigurationKey() {
  return [
    'describeMappedResourceConfiguration',
    '/describeMappedResourceConfiguration',
    'POST',
  ] as const
}

export function usePostDescribeMappedResourceConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeMappedResourceConfiguration.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.describeMappedResourceConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.describeMappedResourceConfiguration.post>[0]
      options?: Parameters<typeof client.describeMappedResourceConfiguration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeMappedResourceConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.describeMappedResourceConfiguration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.describeMappedResourceConfiguration.post>[0]
        options?: Parameters<typeof client.describeMappedResourceConfiguration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.describeMappedResourceConfiguration.post>[0]
            options?: Parameters<typeof client.describeMappedResourceConfiguration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.describeMappedResourceConfiguration.post(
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

export function getPostDescribeMediaStorageConfigurationKey() {
  return [
    'describeMediaStorageConfiguration',
    '/describeMediaStorageConfiguration',
    'POST',
  ] as const
}

export function usePostDescribeMediaStorageConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeMediaStorageConfiguration.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.describeMediaStorageConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.describeMediaStorageConfiguration.post>[0]
      options?: Parameters<typeof client.describeMediaStorageConfiguration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeMediaStorageConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.describeMediaStorageConfiguration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.describeMediaStorageConfiguration.post>[0]
        options?: Parameters<typeof client.describeMediaStorageConfiguration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.describeMediaStorageConfiguration.post>[0]
            options?: Parameters<typeof client.describeMediaStorageConfiguration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.describeMediaStorageConfiguration.post(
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

export function getPostDescribeNotificationConfigurationKey() {
  return [
    'describeNotificationConfiguration',
    '/describeNotificationConfiguration',
    'POST',
  ] as const
}

export function usePostDescribeNotificationConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeNotificationConfiguration.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.describeNotificationConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.describeNotificationConfiguration.post>[0]
      options?: Parameters<typeof client.describeNotificationConfiguration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeNotificationConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.describeNotificationConfiguration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.describeNotificationConfiguration.post>[0]
        options?: Parameters<typeof client.describeNotificationConfiguration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.describeNotificationConfiguration.post>[0]
            options?: Parameters<typeof client.describeNotificationConfiguration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.describeNotificationConfiguration.post(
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

export function getPostDescribeSignalingChannelKey() {
  return ['describeSignalingChannel', '/describeSignalingChannel', 'POST'] as const
}

export function usePostDescribeSignalingChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.describeSignalingChannel.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.describeSignalingChannel.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.describeSignalingChannel.post>[0]
      options?: Parameters<typeof client.describeSignalingChannel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeSignalingChannelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.describeSignalingChannel.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.describeSignalingChannel.post>[0]
        options?: Parameters<typeof client.describeSignalingChannel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.describeSignalingChannel.post>[0]
            options?: Parameters<typeof client.describeSignalingChannel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.describeSignalingChannel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeStreamKey() {
  return ['describeStream', '/describeStream', 'POST'] as const
}

export function usePostDescribeStream<
  TError = Exclude<Awaited<ReturnType<typeof client.describeStream.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.describeStream.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.describeStream.post>[0]
      options?: Parameters<typeof client.describeStream.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.describeStream.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.describeStream.post>[0]
        options?: Parameters<typeof client.describeStream.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.describeStream.post>[0]
            options?: Parameters<typeof client.describeStream.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.describeStream.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetDataEndpointKey() {
  return ['getDataEndpoint', '/getDataEndpoint', 'POST'] as const
}

export function usePostGetDataEndpoint<
  TError = Exclude<Awaited<ReturnType<typeof client.getDataEndpoint.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getDataEndpoint.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getDataEndpoint.post>[0]
      options?: Parameters<typeof client.getDataEndpoint.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetDataEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getDataEndpoint.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getDataEndpoint.post>[0]
        options?: Parameters<typeof client.getDataEndpoint.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getDataEndpoint.post>[0]
            options?: Parameters<typeof client.getDataEndpoint.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getDataEndpoint.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetSignalingChannelEndpointKey() {
  return ['getSignalingChannelEndpoint', '/getSignalingChannelEndpoint', 'POST'] as const
}

export function usePostGetSignalingChannelEndpoint<
  TError = Exclude<
    Awaited<ReturnType<typeof client.getSignalingChannelEndpoint.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.getSignalingChannelEndpoint.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getSignalingChannelEndpoint.post>[0]
      options?: Parameters<typeof client.getSignalingChannelEndpoint.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetSignalingChannelEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.getSignalingChannelEndpoint.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getSignalingChannelEndpoint.post>[0]
        options?: Parameters<typeof client.getSignalingChannelEndpoint.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getSignalingChannelEndpoint.post>[0]
            options?: Parameters<typeof client.getSignalingChannelEndpoint.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getSignalingChannelEndpoint.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListSignalingChannelsKey() {
  return ['listSignalingChannels', '/listSignalingChannels', 'POST'] as const
}

export function usePostListSignalingChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.listSignalingChannels.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listSignalingChannels.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listSignalingChannels.post>[0]
      options?: Parameters<typeof client.listSignalingChannels.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListSignalingChannelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.listSignalingChannels.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listSignalingChannels.post>[0]
        options?: Parameters<typeof client.listSignalingChannels.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listSignalingChannels.post>[0]
            options?: Parameters<typeof client.listSignalingChannels.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listSignalingChannels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListStreamsKey() {
  return ['listStreams', '/listStreams', 'POST'] as const
}

export function usePostListStreams<
  TError = Exclude<Awaited<ReturnType<typeof client.listStreams.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listStreams.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listStreams.post>[0]
      options?: Parameters<typeof client.listStreams.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListStreamsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listStreams.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listStreams.post>[0]
        options?: Parameters<typeof client.listStreams.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listStreams.post>[0]
            options?: Parameters<typeof client.listStreams.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listStreams.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListTagsForResourceKey() {
  return ['ListTagsForResource', '/ListTagsForResource', 'POST'] as const
}

export function usePostListTagsForResource<
  TError = Exclude<Awaited<ReturnType<typeof client.ListTagsForResource.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListTagsForResource.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListTagsForResource.post>[0]
      options?: Parameters<typeof client.ListTagsForResource.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListTagsForResource.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListTagsForResource.post>[0]
        options?: Parameters<typeof client.ListTagsForResource.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListTagsForResource.post>[0]
            options?: Parameters<typeof client.ListTagsForResource.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListTagsForResource.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListTagsForStreamKey() {
  return ['listTagsForStream', '/listTagsForStream', 'POST'] as const
}

export function usePostListTagsForStream<
  TError = Exclude<Awaited<ReturnType<typeof client.listTagsForStream.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listTagsForStream.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listTagsForStream.post>[0]
      options?: Parameters<typeof client.listTagsForStream.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListTagsForStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listTagsForStream.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listTagsForStream.post>[0]
        options?: Parameters<typeof client.listTagsForStream.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listTagsForStream.post>[0]
            options?: Parameters<typeof client.listTagsForStream.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listTagsForStream.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStartEdgeConfigurationUpdateKey() {
  return ['startEdgeConfigurationUpdate', '/startEdgeConfigurationUpdate', 'POST'] as const
}

export function usePostStartEdgeConfigurationUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.startEdgeConfigurationUpdate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.startEdgeConfigurationUpdate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.startEdgeConfigurationUpdate.post>[0]
      options?: Parameters<typeof client.startEdgeConfigurationUpdate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStartEdgeConfigurationUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.startEdgeConfigurationUpdate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.startEdgeConfigurationUpdate.post>[0]
        options?: Parameters<typeof client.startEdgeConfigurationUpdate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.startEdgeConfigurationUpdate.post>[0]
            options?: Parameters<typeof client.startEdgeConfigurationUpdate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.startEdgeConfigurationUpdate.post(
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

export function getPostTagResourceKey() {
  return ['TagResource', '/TagResource', 'POST'] as const
}

export function usePostTagResource<
  TError = Exclude<Awaited<ReturnType<typeof client.TagResource.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.TagResource.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.TagResource.post>[0]
      options?: Parameters<typeof client.TagResource.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.TagResource.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.TagResource.post>[0]
        options?: Parameters<typeof client.TagResource.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.TagResource.post>[0]
            options?: Parameters<typeof client.TagResource.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.TagResource.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTagStreamKey() {
  return ['tagStream', '/tagStream', 'POST'] as const
}

export function usePostTagStream<
  TError = Exclude<Awaited<ReturnType<typeof client.tagStream.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tagStream.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tagStream.post>[0]
      options?: Parameters<typeof client.tagStream.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tagStream.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tagStream.post>[0]
        options?: Parameters<typeof client.tagStream.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tagStream.post>[0]
            options?: Parameters<typeof client.tagStream.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tagStream.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUntagResourceKey() {
  return ['UntagResource', '/UntagResource', 'POST'] as const
}

export function usePostUntagResource<
  TError = Exclude<Awaited<ReturnType<typeof client.UntagResource.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.UntagResource.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.UntagResource.post>[0]
      options?: Parameters<typeof client.UntagResource.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.UntagResource.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.UntagResource.post>[0]
        options?: Parameters<typeof client.UntagResource.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.UntagResource.post>[0]
            options?: Parameters<typeof client.UntagResource.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.UntagResource.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUntagStreamKey() {
  return ['untagStream', '/untagStream', 'POST'] as const
}

export function usePostUntagStream<
  TError = Exclude<Awaited<ReturnType<typeof client.untagStream.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.untagStream.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.untagStream.post>[0]
      options?: Parameters<typeof client.untagStream.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUntagStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.untagStream.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.untagStream.post>[0]
        options?: Parameters<typeof client.untagStream.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.untagStream.post>[0]
            options?: Parameters<typeof client.untagStream.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.untagStream.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateDataRetentionKey() {
  return ['updateDataRetention', '/updateDataRetention', 'POST'] as const
}

export function usePostUpdateDataRetention<
  TError = Exclude<Awaited<ReturnType<typeof client.updateDataRetention.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.updateDataRetention.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.updateDataRetention.post>[0]
      options?: Parameters<typeof client.updateDataRetention.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateDataRetentionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.updateDataRetention.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.updateDataRetention.post>[0]
        options?: Parameters<typeof client.updateDataRetention.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.updateDataRetention.post>[0]
            options?: Parameters<typeof client.updateDataRetention.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.updateDataRetention.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateImageGenerationConfigurationKey() {
  return [
    'updateImageGenerationConfiguration',
    '/updateImageGenerationConfiguration',
    'POST',
  ] as const
}

export function usePostUpdateImageGenerationConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.updateImageGenerationConfiguration.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.updateImageGenerationConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.updateImageGenerationConfiguration.post>[0]
      options?: Parameters<typeof client.updateImageGenerationConfiguration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateImageGenerationConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.updateImageGenerationConfiguration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.updateImageGenerationConfiguration.post>[0]
        options?: Parameters<typeof client.updateImageGenerationConfiguration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.updateImageGenerationConfiguration.post>[0]
            options?: Parameters<typeof client.updateImageGenerationConfiguration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.updateImageGenerationConfiguration.post(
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

export function getPostUpdateMediaStorageConfigurationKey() {
  return ['updateMediaStorageConfiguration', '/updateMediaStorageConfiguration', 'POST'] as const
}

export function usePostUpdateMediaStorageConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.updateMediaStorageConfiguration.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.updateMediaStorageConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.updateMediaStorageConfiguration.post>[0]
      options?: Parameters<typeof client.updateMediaStorageConfiguration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateMediaStorageConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.updateMediaStorageConfiguration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.updateMediaStorageConfiguration.post>[0]
        options?: Parameters<typeof client.updateMediaStorageConfiguration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.updateMediaStorageConfiguration.post>[0]
            options?: Parameters<typeof client.updateMediaStorageConfiguration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.updateMediaStorageConfiguration.post(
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

export function getPostUpdateNotificationConfigurationKey() {
  return ['updateNotificationConfiguration', '/updateNotificationConfiguration', 'POST'] as const
}

export function usePostUpdateNotificationConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.updateNotificationConfiguration.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.updateNotificationConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.updateNotificationConfiguration.post>[0]
      options?: Parameters<typeof client.updateNotificationConfiguration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateNotificationConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.updateNotificationConfiguration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.updateNotificationConfiguration.post>[0]
        options?: Parameters<typeof client.updateNotificationConfiguration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.updateNotificationConfiguration.post>[0]
            options?: Parameters<typeof client.updateNotificationConfiguration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.updateNotificationConfiguration.post(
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

export function getPostUpdateSignalingChannelKey() {
  return ['updateSignalingChannel', '/updateSignalingChannel', 'POST'] as const
}

export function usePostUpdateSignalingChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.updateSignalingChannel.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.updateSignalingChannel.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.updateSignalingChannel.post>[0]
      options?: Parameters<typeof client.updateSignalingChannel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateSignalingChannelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.updateSignalingChannel.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.updateSignalingChannel.post>[0]
        options?: Parameters<typeof client.updateSignalingChannel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.updateSignalingChannel.post>[0]
            options?: Parameters<typeof client.updateSignalingChannel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.updateSignalingChannel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateStreamKey() {
  return ['updateStream', '/updateStream', 'POST'] as const
}

export function usePostUpdateStream<
  TError = Exclude<Awaited<ReturnType<typeof client.updateStream.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.updateStream.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.updateStream.post>[0]
      options?: Parameters<typeof client.updateStream.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.updateStream.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.updateStream.post>[0]
        options?: Parameters<typeof client.updateStream.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.updateStream.post>[0]
            options?: Parameters<typeof client.updateStream.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.updateStream.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
