import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostCreateSignalingChannelMutationKey() {
  return ['createSignalingChannel', '/createSignalingChannel', 'POST'] as const
}

export function getPostCreateSignalingChannelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createSignalingChannel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.createSignalingChannel.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.createSignalingChannel.post>[0]
      options?: Parameters<typeof client.createSignalingChannel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateSignalingChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createSignalingChannel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateSignalingChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.createSignalingChannel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.createSignalingChannel.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.createSignalingChannel.post>[0]
            options?: Parameters<typeof client.createSignalingChannel.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCreateSignalingChannelMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreateStreamMutationKey() {
  return ['createStream', '/createStream', 'POST'] as const
}

export function getPostCreateStreamMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createStream.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.createStream.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.createStream.post>[0]
      options?: Parameters<typeof client.createStream.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createStream.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateStream<
  TError = Exclude<Awaited<ReturnType<typeof client.createStream.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.createStream.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.createStream.post>[0]
            options?: Parameters<typeof client.createStream.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCreateStreamMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteSignalingChannelMutationKey() {
  return ['deleteSignalingChannel', '/deleteSignalingChannel', 'POST'] as const
}

export function getPostDeleteSignalingChannelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteSignalingChannel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.deleteSignalingChannel.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.deleteSignalingChannel.post>[0]
      options?: Parameters<typeof client.deleteSignalingChannel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteSignalingChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteSignalingChannel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteSignalingChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteSignalingChannel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.deleteSignalingChannel.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.deleteSignalingChannel.post>[0]
            options?: Parameters<typeof client.deleteSignalingChannel.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDeleteSignalingChannelMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteStreamMutationKey() {
  return ['deleteStream', '/deleteStream', 'POST'] as const
}

export function getPostDeleteStreamMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteStream.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deleteStream.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.deleteStream.post>[0]
      options?: Parameters<typeof client.deleteStream.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteStream.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteStream<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteStream.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.deleteStream.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.deleteStream.post>[0]
            options?: Parameters<typeof client.deleteStream.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDeleteStreamMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeEdgeConfigurationMutationKey() {
  return ['describeEdgeConfiguration', '/describeEdgeConfiguration', 'POST'] as const
}

export function getPostDescribeEdgeConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeEdgeConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.describeEdgeConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.describeEdgeConfiguration.post>[0]
      options?: Parameters<typeof client.describeEdgeConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeEdgeConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describeEdgeConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeEdgeConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeEdgeConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.describeEdgeConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.describeEdgeConfiguration.post>[0]
            options?: Parameters<typeof client.describeEdgeConfiguration.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDescribeEdgeConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeImageGenerationConfigurationMutationKey() {
  return [
    'describeImageGenerationConfiguration',
    '/describeImageGenerationConfiguration',
    'POST',
  ] as const
}

export function getPostDescribeImageGenerationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeImageGenerationConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.describeImageGenerationConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.describeImageGenerationConfiguration.post>[0]
      options?: Parameters<typeof client.describeImageGenerationConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeImageGenerationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describeImageGenerationConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeImageGenerationConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeImageGenerationConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.describeImageGenerationConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.describeImageGenerationConfiguration.post>[0]
            options?: Parameters<typeof client.describeImageGenerationConfiguration.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDescribeImageGenerationConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeMappedResourceConfigurationMutationKey() {
  return [
    'describeMappedResourceConfiguration',
    '/describeMappedResourceConfiguration',
    'POST',
  ] as const
}

export function getPostDescribeMappedResourceConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeMappedResourceConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.describeMappedResourceConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.describeMappedResourceConfiguration.post>[0]
      options?: Parameters<typeof client.describeMappedResourceConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeMappedResourceConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describeMappedResourceConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeMappedResourceConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeMappedResourceConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.describeMappedResourceConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.describeMappedResourceConfiguration.post>[0]
            options?: Parameters<typeof client.describeMappedResourceConfiguration.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDescribeMappedResourceConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeMediaStorageConfigurationMutationKey() {
  return [
    'describeMediaStorageConfiguration',
    '/describeMediaStorageConfiguration',
    'POST',
  ] as const
}

export function getPostDescribeMediaStorageConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeMediaStorageConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.describeMediaStorageConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.describeMediaStorageConfiguration.post>[0]
      options?: Parameters<typeof client.describeMediaStorageConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeMediaStorageConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describeMediaStorageConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeMediaStorageConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeMediaStorageConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.describeMediaStorageConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.describeMediaStorageConfiguration.post>[0]
            options?: Parameters<typeof client.describeMediaStorageConfiguration.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDescribeMediaStorageConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeNotificationConfigurationMutationKey() {
  return [
    'describeNotificationConfiguration',
    '/describeNotificationConfiguration',
    'POST',
  ] as const
}

export function getPostDescribeNotificationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeNotificationConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.describeNotificationConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.describeNotificationConfiguration.post>[0]
      options?: Parameters<typeof client.describeNotificationConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeNotificationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describeNotificationConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeNotificationConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeNotificationConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.describeNotificationConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.describeNotificationConfiguration.post>[0]
            options?: Parameters<typeof client.describeNotificationConfiguration.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDescribeNotificationConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeSignalingChannelMutationKey() {
  return ['describeSignalingChannel', '/describeSignalingChannel', 'POST'] as const
}

export function getPostDescribeSignalingChannelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.describeSignalingChannel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.describeSignalingChannel.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.describeSignalingChannel.post>[0]
      options?: Parameters<typeof client.describeSignalingChannel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeSignalingChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describeSignalingChannel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeSignalingChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.describeSignalingChannel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.describeSignalingChannel.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.describeSignalingChannel.post>[0]
            options?: Parameters<typeof client.describeSignalingChannel.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDescribeSignalingChannelMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeStreamMutationKey() {
  return ['describeStream', '/describeStream', 'POST'] as const
}

export function getPostDescribeStreamMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.describeStream.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.describeStream.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.describeStream.post>[0]
      options?: Parameters<typeof client.describeStream.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describeStream.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeStream<
  TError = Exclude<Awaited<ReturnType<typeof client.describeStream.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.describeStream.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.describeStream.post>[0]
            options?: Parameters<typeof client.describeStream.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDescribeStreamMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetDataEndpointMutationKey() {
  return ['getDataEndpoint', '/getDataEndpoint', 'POST'] as const
}

export function getPostGetDataEndpointMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getDataEndpoint.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getDataEndpoint.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getDataEndpoint.post>[0]
      options?: Parameters<typeof client.getDataEndpoint.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetDataEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getDataEndpoint.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetDataEndpoint<
  TError = Exclude<Awaited<ReturnType<typeof client.getDataEndpoint.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getDataEndpoint.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.getDataEndpoint.post>[0]
            options?: Parameters<typeof client.getDataEndpoint.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetDataEndpointMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetSignalingChannelEndpointMutationKey() {
  return ['getSignalingChannelEndpoint', '/getSignalingChannelEndpoint', 'POST'] as const
}

export function getPostGetSignalingChannelEndpointMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.getSignalingChannelEndpoint.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.getSignalingChannelEndpoint.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.getSignalingChannelEndpoint.post>[0]
      options?: Parameters<typeof client.getSignalingChannelEndpoint.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetSignalingChannelEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getSignalingChannelEndpoint.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetSignalingChannelEndpoint<
  TError = Exclude<
    Awaited<ReturnType<typeof client.getSignalingChannelEndpoint.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getSignalingChannelEndpoint.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.getSignalingChannelEndpoint.post>[0]
            options?: Parameters<typeof client.getSignalingChannelEndpoint.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetSignalingChannelEndpointMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListSignalingChannelsMutationKey() {
  return ['listSignalingChannels', '/listSignalingChannels', 'POST'] as const
}

export function getPostListSignalingChannelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listSignalingChannels.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listSignalingChannels.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listSignalingChannels.post>[0]
      options?: Parameters<typeof client.listSignalingChannels.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListSignalingChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listSignalingChannels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListSignalingChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.listSignalingChannels.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.listSignalingChannels.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.listSignalingChannels.post>[0]
            options?: Parameters<typeof client.listSignalingChannels.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostListSignalingChannelsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListStreamsMutationKey() {
  return ['listStreams', '/listStreams', 'POST'] as const
}

export function getPostListStreamsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listStreams.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listStreams.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listStreams.post>[0]
      options?: Parameters<typeof client.listStreams.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListStreamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listStreams.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListStreams<
  TError = Exclude<Awaited<ReturnType<typeof client.listStreams.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.listStreams.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.listStreams.post>[0]
            options?: Parameters<typeof client.listStreams.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostListStreamsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListTagsForResourceMutationKey() {
  return ['ListTagsForResource', '/ListTagsForResource', 'POST'] as const
}

export function getPostListTagsForResourceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListTagsForResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListTagsForResource.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListTagsForResource.post>[0]
      options?: Parameters<typeof client.ListTagsForResource.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListTagsForResource.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListTagsForResource<
  TError = Exclude<Awaited<ReturnType<typeof client.ListTagsForResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ListTagsForResource.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ListTagsForResource.post>[0]
            options?: Parameters<typeof client.ListTagsForResource.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostListTagsForResourceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListTagsForStreamMutationKey() {
  return ['listTagsForStream', '/listTagsForStream', 'POST'] as const
}

export function getPostListTagsForStreamMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listTagsForStream.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listTagsForStream.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listTagsForStream.post>[0]
      options?: Parameters<typeof client.listTagsForStream.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListTagsForStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listTagsForStream.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListTagsForStream<
  TError = Exclude<Awaited<ReturnType<typeof client.listTagsForStream.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.listTagsForStream.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.listTagsForStream.post>[0]
            options?: Parameters<typeof client.listTagsForStream.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostListTagsForStreamMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostStartEdgeConfigurationUpdateMutationKey() {
  return ['startEdgeConfigurationUpdate', '/startEdgeConfigurationUpdate', 'POST'] as const
}

export function getPostStartEdgeConfigurationUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.startEdgeConfigurationUpdate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.startEdgeConfigurationUpdate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.startEdgeConfigurationUpdate.post>[0]
      options?: Parameters<typeof client.startEdgeConfigurationUpdate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStartEdgeConfigurationUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.startEdgeConfigurationUpdate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStartEdgeConfigurationUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.startEdgeConfigurationUpdate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.startEdgeConfigurationUpdate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.startEdgeConfigurationUpdate.post>[0]
            options?: Parameters<typeof client.startEdgeConfigurationUpdate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostStartEdgeConfigurationUpdateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTagResourceMutationKey() {
  return ['TagResource', '/TagResource', 'POST'] as const
}

export function getPostTagResourceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.TagResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.TagResource.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.TagResource.post>[0]
      options?: Parameters<typeof client.TagResource.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.TagResource.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTagResource<
  TError = Exclude<Awaited<ReturnType<typeof client.TagResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.TagResource.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.TagResource.post>[0]
            options?: Parameters<typeof client.TagResource.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTagResourceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTagStreamMutationKey() {
  return ['tagStream', '/tagStream', 'POST'] as const
}

export function getPostTagStreamMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tagStream.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tagStream.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tagStream.post>[0]
      options?: Parameters<typeof client.tagStream.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagStream.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTagStream<
  TError = Exclude<Awaited<ReturnType<typeof client.tagStream.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tagStream.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tagStream.post>[0]
            options?: Parameters<typeof client.tagStream.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTagStreamMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUntagResourceMutationKey() {
  return ['UntagResource', '/UntagResource', 'POST'] as const
}

export function getPostUntagResourceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.UntagResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.UntagResource.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.UntagResource.post>[0]
      options?: Parameters<typeof client.UntagResource.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UntagResource.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUntagResource<
  TError = Exclude<Awaited<ReturnType<typeof client.UntagResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.UntagResource.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.UntagResource.post>[0]
            options?: Parameters<typeof client.UntagResource.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUntagResourceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUntagStreamMutationKey() {
  return ['untagStream', '/untagStream', 'POST'] as const
}

export function getPostUntagStreamMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.untagStream.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.untagStream.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.untagStream.post>[0]
      options?: Parameters<typeof client.untagStream.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUntagStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.untagStream.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUntagStream<
  TError = Exclude<Awaited<ReturnType<typeof client.untagStream.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.untagStream.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.untagStream.post>[0]
            options?: Parameters<typeof client.untagStream.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUntagStreamMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUpdateDataRetentionMutationKey() {
  return ['updateDataRetention', '/updateDataRetention', 'POST'] as const
}

export function getPostUpdateDataRetentionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.updateDataRetention.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.updateDataRetention.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.updateDataRetention.post>[0]
      options?: Parameters<typeof client.updateDataRetention.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateDataRetentionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.updateDataRetention.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateDataRetention<
  TError = Exclude<Awaited<ReturnType<typeof client.updateDataRetention.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.updateDataRetention.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.updateDataRetention.post>[0]
            options?: Parameters<typeof client.updateDataRetention.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUpdateDataRetentionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUpdateImageGenerationConfigurationMutationKey() {
  return [
    'updateImageGenerationConfiguration',
    '/updateImageGenerationConfiguration',
    'POST',
  ] as const
}

export function getPostUpdateImageGenerationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.updateImageGenerationConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.updateImageGenerationConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.updateImageGenerationConfiguration.post>[0]
      options?: Parameters<typeof client.updateImageGenerationConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateImageGenerationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.updateImageGenerationConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateImageGenerationConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.updateImageGenerationConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.updateImageGenerationConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.updateImageGenerationConfiguration.post>[0]
            options?: Parameters<typeof client.updateImageGenerationConfiguration.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUpdateImageGenerationConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUpdateMediaStorageConfigurationMutationKey() {
  return ['updateMediaStorageConfiguration', '/updateMediaStorageConfiguration', 'POST'] as const
}

export function getPostUpdateMediaStorageConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.updateMediaStorageConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.updateMediaStorageConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.updateMediaStorageConfiguration.post>[0]
      options?: Parameters<typeof client.updateMediaStorageConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateMediaStorageConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.updateMediaStorageConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateMediaStorageConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.updateMediaStorageConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.updateMediaStorageConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.updateMediaStorageConfiguration.post>[0]
            options?: Parameters<typeof client.updateMediaStorageConfiguration.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUpdateMediaStorageConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUpdateNotificationConfigurationMutationKey() {
  return ['updateNotificationConfiguration', '/updateNotificationConfiguration', 'POST'] as const
}

export function getPostUpdateNotificationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.updateNotificationConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.updateNotificationConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.updateNotificationConfiguration.post>[0]
      options?: Parameters<typeof client.updateNotificationConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateNotificationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.updateNotificationConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateNotificationConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.updateNotificationConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.updateNotificationConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.updateNotificationConfiguration.post>[0]
            options?: Parameters<typeof client.updateNotificationConfiguration.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUpdateNotificationConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUpdateSignalingChannelMutationKey() {
  return ['updateSignalingChannel', '/updateSignalingChannel', 'POST'] as const
}

export function getPostUpdateSignalingChannelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.updateSignalingChannel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.updateSignalingChannel.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.updateSignalingChannel.post>[0]
      options?: Parameters<typeof client.updateSignalingChannel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateSignalingChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.updateSignalingChannel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateSignalingChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.updateSignalingChannel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.updateSignalingChannel.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.updateSignalingChannel.post>[0]
            options?: Parameters<typeof client.updateSignalingChannel.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUpdateSignalingChannelMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUpdateStreamMutationKey() {
  return ['updateStream', '/updateStream', 'POST'] as const
}

export function getPostUpdateStreamMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.updateStream.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.updateStream.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.updateStream.post>[0]
      options?: Parameters<typeof client.updateStream.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.updateStream.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateStream<
  TError = Exclude<Awaited<ReturnType<typeof client.updateStream.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.updateStream.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.updateStream.post>[0]
            options?: Parameters<typeof client.updateStream.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUpdateStreamMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
