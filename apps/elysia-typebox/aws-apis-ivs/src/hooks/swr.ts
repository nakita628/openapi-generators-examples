import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getBatchGetChannelKey() {
  return ['BatchGetChannel'] as const
}

export function getBatchGetStreamKeyKey() {
  return ['BatchGetStreamKey'] as const
}

export function getCreateChannelKey() {
  return ['CreateChannel'] as const
}

export function getCreateRecordingConfigurationKey() {
  return ['CreateRecordingConfiguration'] as const
}

export function getCreateStreamKeyKey() {
  return ['CreateStreamKey'] as const
}

export function getDeleteChannelKey() {
  return ['DeleteChannel'] as const
}

export function getDeletePlaybackKeyPairKey() {
  return ['DeletePlaybackKeyPair'] as const
}

export function getDeleteRecordingConfigurationKey() {
  return ['DeleteRecordingConfiguration'] as const
}

export function getDeleteStreamKeyKey() {
  return ['DeleteStreamKey'] as const
}

export function getGetChannelKey() {
  return ['GetChannel'] as const
}

export function getGetPlaybackKeyPairKey() {
  return ['GetPlaybackKeyPair'] as const
}

export function getGetRecordingConfigurationKey() {
  return ['GetRecordingConfiguration'] as const
}

export function getGetStreamKey() {
  return ['GetStream'] as const
}

export function getGetStreamKeyKey() {
  return ['GetStreamKey'] as const
}

export function getGetStreamSessionKey() {
  return ['GetStreamSession'] as const
}

export function getImportPlaybackKeyPairKey() {
  return ['ImportPlaybackKeyPair'] as const
}

export function getListChannelsKey() {
  return ['ListChannels'] as const
}

export function getListPlaybackKeyPairsKey() {
  return ['ListPlaybackKeyPairs'] as const
}

export function getListRecordingConfigurationsKey() {
  return ['ListRecordingConfigurations'] as const
}

export function getListStreamKeysKey() {
  return ['ListStreamKeys'] as const
}

export function getListStreamSessionsKey() {
  return ['ListStreamSessions'] as const
}

export function getListStreamsKey() {
  return ['ListStreams'] as const
}

export function getPutMetadataKey() {
  return ['PutMetadata'] as const
}

export function getStopStreamKey() {
  return ['StopStream'] as const
}

export function getUpdateChannelKey() {
  return ['UpdateChannel'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getPostBatchGetChannelKey() {
  return ['BatchGetChannel', '/BatchGetChannel', 'POST'] as const
}

export function usePostBatchGetChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchGetChannel.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.BatchGetChannel.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.BatchGetChannel.post>[0]
      options?: Parameters<typeof client.BatchGetChannel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBatchGetChannelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.BatchGetChannel.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.BatchGetChannel.post>[0]
        options?: Parameters<typeof client.BatchGetChannel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.BatchGetChannel.post>[0]
            options?: Parameters<typeof client.BatchGetChannel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.BatchGetChannel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBatchGetStreamKeyKey() {
  return ['BatchGetStreamKey', '/BatchGetStreamKey', 'POST'] as const
}

export function usePostBatchGetStreamKey<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchGetStreamKey.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.BatchGetStreamKey.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.BatchGetStreamKey.post>[0]
      options?: Parameters<typeof client.BatchGetStreamKey.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBatchGetStreamKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.BatchGetStreamKey.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.BatchGetStreamKey.post>[0]
        options?: Parameters<typeof client.BatchGetStreamKey.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.BatchGetStreamKey.post>[0]
            options?: Parameters<typeof client.BatchGetStreamKey.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.BatchGetStreamKey.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateChannelKey() {
  return ['CreateChannel', '/CreateChannel', 'POST'] as const
}

export function usePostCreateChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateChannel.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CreateChannel.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CreateChannel.post>[0]
      options?: Parameters<typeof client.CreateChannel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateChannelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CreateChannel.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CreateChannel.post>[0]
        options?: Parameters<typeof client.CreateChannel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CreateChannel.post>[0]
            options?: Parameters<typeof client.CreateChannel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CreateChannel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateRecordingConfigurationKey() {
  return ['CreateRecordingConfiguration', '/CreateRecordingConfiguration', 'POST'] as const
}

export function usePostCreateRecordingConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.CreateRecordingConfiguration.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.CreateRecordingConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CreateRecordingConfiguration.post>[0]
      options?: Parameters<typeof client.CreateRecordingConfiguration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateRecordingConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.CreateRecordingConfiguration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CreateRecordingConfiguration.post>[0]
        options?: Parameters<typeof client.CreateRecordingConfiguration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CreateRecordingConfiguration.post>[0]
            options?: Parameters<typeof client.CreateRecordingConfiguration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CreateRecordingConfiguration.post(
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

export function getPostCreateStreamKeyKey() {
  return ['CreateStreamKey', '/CreateStreamKey', 'POST'] as const
}

export function usePostCreateStreamKey<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateStreamKey.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CreateStreamKey.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CreateStreamKey.post>[0]
      options?: Parameters<typeof client.CreateStreamKey.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateStreamKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CreateStreamKey.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CreateStreamKey.post>[0]
        options?: Parameters<typeof client.CreateStreamKey.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CreateStreamKey.post>[0]
            options?: Parameters<typeof client.CreateStreamKey.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CreateStreamKey.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteChannelKey() {
  return ['DeleteChannel', '/DeleteChannel', 'POST'] as const
}

export function usePostDeleteChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteChannel.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DeleteChannel.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DeleteChannel.post>[0]
      options?: Parameters<typeof client.DeleteChannel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteChannelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.DeleteChannel.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DeleteChannel.post>[0]
        options?: Parameters<typeof client.DeleteChannel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DeleteChannel.post>[0]
            options?: Parameters<typeof client.DeleteChannel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DeleteChannel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeletePlaybackKeyPairKey() {
  return ['DeletePlaybackKeyPair', '/DeletePlaybackKeyPair', 'POST'] as const
}

export function usePostDeletePlaybackKeyPair<
  TError = Exclude<Awaited<ReturnType<typeof client.DeletePlaybackKeyPair.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DeletePlaybackKeyPair.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DeletePlaybackKeyPair.post>[0]
      options?: Parameters<typeof client.DeletePlaybackKeyPair.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeletePlaybackKeyPairKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.DeletePlaybackKeyPair.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DeletePlaybackKeyPair.post>[0]
        options?: Parameters<typeof client.DeletePlaybackKeyPair.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DeletePlaybackKeyPair.post>[0]
            options?: Parameters<typeof client.DeletePlaybackKeyPair.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DeletePlaybackKeyPair.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteRecordingConfigurationKey() {
  return ['DeleteRecordingConfiguration', '/DeleteRecordingConfiguration', 'POST'] as const
}

export function usePostDeleteRecordingConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DeleteRecordingConfiguration.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.DeleteRecordingConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DeleteRecordingConfiguration.post>[0]
      options?: Parameters<typeof client.DeleteRecordingConfiguration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteRecordingConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.DeleteRecordingConfiguration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DeleteRecordingConfiguration.post>[0]
        options?: Parameters<typeof client.DeleteRecordingConfiguration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DeleteRecordingConfiguration.post>[0]
            options?: Parameters<typeof client.DeleteRecordingConfiguration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DeleteRecordingConfiguration.post(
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

export function getPostDeleteStreamKeyKey() {
  return ['DeleteStreamKey', '/DeleteStreamKey', 'POST'] as const
}

export function usePostDeleteStreamKey<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteStreamKey.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DeleteStreamKey.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DeleteStreamKey.post>[0]
      options?: Parameters<typeof client.DeleteStreamKey.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteStreamKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.DeleteStreamKey.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DeleteStreamKey.post>[0]
        options?: Parameters<typeof client.DeleteStreamKey.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DeleteStreamKey.post>[0]
            options?: Parameters<typeof client.DeleteStreamKey.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DeleteStreamKey.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetChannelKey() {
  return ['GetChannel', '/GetChannel', 'POST'] as const
}

export function usePostGetChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.GetChannel.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.GetChannel.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GetChannel.post>[0]
      options?: Parameters<typeof client.GetChannel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetChannelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.GetChannel.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GetChannel.post>[0]
        options?: Parameters<typeof client.GetChannel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GetChannel.post>[0]
            options?: Parameters<typeof client.GetChannel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GetChannel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetPlaybackKeyPairKey() {
  return ['GetPlaybackKeyPair', '/GetPlaybackKeyPair', 'POST'] as const
}

export function usePostGetPlaybackKeyPair<
  TError = Exclude<Awaited<ReturnType<typeof client.GetPlaybackKeyPair.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.GetPlaybackKeyPair.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GetPlaybackKeyPair.post>[0]
      options?: Parameters<typeof client.GetPlaybackKeyPair.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetPlaybackKeyPairKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.GetPlaybackKeyPair.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GetPlaybackKeyPair.post>[0]
        options?: Parameters<typeof client.GetPlaybackKeyPair.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GetPlaybackKeyPair.post>[0]
            options?: Parameters<typeof client.GetPlaybackKeyPair.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GetPlaybackKeyPair.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetRecordingConfigurationKey() {
  return ['GetRecordingConfiguration', '/GetRecordingConfiguration', 'POST'] as const
}

export function usePostGetRecordingConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.GetRecordingConfiguration.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.GetRecordingConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GetRecordingConfiguration.post>[0]
      options?: Parameters<typeof client.GetRecordingConfiguration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetRecordingConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.GetRecordingConfiguration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GetRecordingConfiguration.post>[0]
        options?: Parameters<typeof client.GetRecordingConfiguration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GetRecordingConfiguration.post>[0]
            options?: Parameters<typeof client.GetRecordingConfiguration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GetRecordingConfiguration.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetStreamKey() {
  return ['GetStream', '/GetStream', 'POST'] as const
}

export function usePostGetStream<
  TError = Exclude<Awaited<ReturnType<typeof client.GetStream.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.GetStream.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GetStream.post>[0]
      options?: Parameters<typeof client.GetStream.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.GetStream.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GetStream.post>[0]
        options?: Parameters<typeof client.GetStream.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GetStream.post>[0]
            options?: Parameters<typeof client.GetStream.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GetStream.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetStreamKeyKey() {
  return ['GetStreamKey', '/GetStreamKey', 'POST'] as const
}

export function usePostGetStreamKey<
  TError = Exclude<Awaited<ReturnType<typeof client.GetStreamKey.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.GetStreamKey.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GetStreamKey.post>[0]
      options?: Parameters<typeof client.GetStreamKey.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetStreamKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.GetStreamKey.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GetStreamKey.post>[0]
        options?: Parameters<typeof client.GetStreamKey.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GetStreamKey.post>[0]
            options?: Parameters<typeof client.GetStreamKey.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GetStreamKey.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetStreamSessionKey() {
  return ['GetStreamSession', '/GetStreamSession', 'POST'] as const
}

export function usePostGetStreamSession<
  TError = Exclude<Awaited<ReturnType<typeof client.GetStreamSession.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.GetStreamSession.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GetStreamSession.post>[0]
      options?: Parameters<typeof client.GetStreamSession.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetStreamSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.GetStreamSession.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GetStreamSession.post>[0]
        options?: Parameters<typeof client.GetStreamSession.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GetStreamSession.post>[0]
            options?: Parameters<typeof client.GetStreamSession.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GetStreamSession.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostImportPlaybackKeyPairKey() {
  return ['ImportPlaybackKeyPair', '/ImportPlaybackKeyPair', 'POST'] as const
}

export function usePostImportPlaybackKeyPair<
  TError = Exclude<Awaited<ReturnType<typeof client.ImportPlaybackKeyPair.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ImportPlaybackKeyPair.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ImportPlaybackKeyPair.post>[0]
      options?: Parameters<typeof client.ImportPlaybackKeyPair.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostImportPlaybackKeyPairKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ImportPlaybackKeyPair.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ImportPlaybackKeyPair.post>[0]
        options?: Parameters<typeof client.ImportPlaybackKeyPair.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ImportPlaybackKeyPair.post>[0]
            options?: Parameters<typeof client.ImportPlaybackKeyPair.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ImportPlaybackKeyPair.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListChannelsKey() {
  return ['ListChannels', '/ListChannels', 'POST'] as const
}

export function usePostListChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.ListChannels.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListChannels.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListChannels.post>[0]
      options?: Parameters<typeof client.ListChannels.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListChannelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListChannels.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListChannels.post>[0]
        options?: Parameters<typeof client.ListChannels.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListChannels.post>[0]
            options?: Parameters<typeof client.ListChannels.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListChannels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListPlaybackKeyPairsKey() {
  return ['ListPlaybackKeyPairs', '/ListPlaybackKeyPairs', 'POST'] as const
}

export function usePostListPlaybackKeyPairs<
  TError = Exclude<Awaited<ReturnType<typeof client.ListPlaybackKeyPairs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListPlaybackKeyPairs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListPlaybackKeyPairs.post>[0]
      options?: Parameters<typeof client.ListPlaybackKeyPairs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListPlaybackKeyPairsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ListPlaybackKeyPairs.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListPlaybackKeyPairs.post>[0]
        options?: Parameters<typeof client.ListPlaybackKeyPairs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListPlaybackKeyPairs.post>[0]
            options?: Parameters<typeof client.ListPlaybackKeyPairs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListPlaybackKeyPairs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListRecordingConfigurationsKey() {
  return ['ListRecordingConfigurations', '/ListRecordingConfigurations', 'POST'] as const
}

export function usePostListRecordingConfigurations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListRecordingConfigurations.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ListRecordingConfigurations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListRecordingConfigurations.post>[0]
      options?: Parameters<typeof client.ListRecordingConfigurations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListRecordingConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ListRecordingConfigurations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListRecordingConfigurations.post>[0]
        options?: Parameters<typeof client.ListRecordingConfigurations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListRecordingConfigurations.post>[0]
            options?: Parameters<typeof client.ListRecordingConfigurations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListRecordingConfigurations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListStreamKeysKey() {
  return ['ListStreamKeys', '/ListStreamKeys', 'POST'] as const
}

export function usePostListStreamKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.ListStreamKeys.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListStreamKeys.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListStreamKeys.post>[0]
      options?: Parameters<typeof client.ListStreamKeys.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListStreamKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListStreamKeys.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListStreamKeys.post>[0]
        options?: Parameters<typeof client.ListStreamKeys.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListStreamKeys.post>[0]
            options?: Parameters<typeof client.ListStreamKeys.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListStreamKeys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListStreamSessionsKey() {
  return ['ListStreamSessions', '/ListStreamSessions', 'POST'] as const
}

export function usePostListStreamSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListStreamSessions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListStreamSessions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListStreamSessions.post>[0]
      options?: Parameters<typeof client.ListStreamSessions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListStreamSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListStreamSessions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListStreamSessions.post>[0]
        options?: Parameters<typeof client.ListStreamSessions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListStreamSessions.post>[0]
            options?: Parameters<typeof client.ListStreamSessions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListStreamSessions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListStreamsKey() {
  return ['ListStreams', '/ListStreams', 'POST'] as const
}

export function usePostListStreams<
  TError = Exclude<Awaited<ReturnType<typeof client.ListStreams.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListStreams.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListStreams.post>[0]
      options?: Parameters<typeof client.ListStreams.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListStreamsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListStreams.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListStreams.post>[0]
        options?: Parameters<typeof client.ListStreams.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListStreams.post>[0]
            options?: Parameters<typeof client.ListStreams.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListStreams.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagsResourceArnKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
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
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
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

export function getPostPutMetadataKey() {
  return ['PutMetadata', '/PutMetadata', 'POST'] as const
}

export function usePostPutMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.PutMetadata.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.PutMetadata.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.PutMetadata.post>[0]
      options?: Parameters<typeof client.PutMetadata.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPutMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.PutMetadata.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.PutMetadata.post>[0]
        options?: Parameters<typeof client.PutMetadata.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.PutMetadata.post>[0]
            options?: Parameters<typeof client.PutMetadata.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.PutMetadata.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStopStreamKey() {
  return ['StopStream', '/StopStream', 'POST'] as const
}

export function usePostStopStream<
  TError = Exclude<Awaited<ReturnType<typeof client.StopStream.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.StopStream.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.StopStream.post>[0]
      options?: Parameters<typeof client.StopStream.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStopStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.StopStream.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.StopStream.post>[0]
        options?: Parameters<typeof client.StopStream.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.StopStream.post>[0]
            options?: Parameters<typeof client.StopStream.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.StopStream.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateChannelKey() {
  return ['UpdateChannel', '/UpdateChannel', 'POST'] as const
}

export function usePostUpdateChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateChannel.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.UpdateChannel.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.UpdateChannel.post>[0]
      options?: Parameters<typeof client.UpdateChannel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateChannelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.UpdateChannel.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.UpdateChannel.post>[0]
        options?: Parameters<typeof client.UpdateChannel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.UpdateChannel.post>[0]
            options?: Parameters<typeof client.UpdateChannel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.UpdateChannel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
