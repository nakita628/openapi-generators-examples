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

export function getPostBatchGetChannelMutationKey() {
  return ['BatchGetChannel', '/BatchGetChannel', 'POST'] as const
}

export function getPostBatchGetChannelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchGetChannel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.BatchGetChannel.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.BatchGetChannel.post>[0]
      options?: Parameters<typeof client.BatchGetChannel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBatchGetChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.BatchGetChannel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBatchGetChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchGetChannel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.BatchGetChannel.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.BatchGetChannel.post>[0]
            options?: Parameters<typeof client.BatchGetChannel.post>[1]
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
  const mutationDefaults = getPostBatchGetChannelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBatchGetStreamKeyMutationKey() {
  return ['BatchGetStreamKey', '/BatchGetStreamKey', 'POST'] as const
}

export function getPostBatchGetStreamKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchGetStreamKey.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.BatchGetStreamKey.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.BatchGetStreamKey.post>[0]
      options?: Parameters<typeof client.BatchGetStreamKey.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBatchGetStreamKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.BatchGetStreamKey.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBatchGetStreamKey<
  TError = Exclude<Awaited<ReturnType<typeof client.BatchGetStreamKey.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.BatchGetStreamKey.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.BatchGetStreamKey.post>[0]
            options?: Parameters<typeof client.BatchGetStreamKey.post>[1]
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
  const mutationDefaults = getPostBatchGetStreamKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCreateChannelMutationKey() {
  return ['CreateChannel', '/CreateChannel', 'POST'] as const
}

export function getPostCreateChannelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateChannel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CreateChannel.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CreateChannel.post>[0]
      options?: Parameters<typeof client.CreateChannel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CreateChannel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCreateChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateChannel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.CreateChannel.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.CreateChannel.post>[0]
            options?: Parameters<typeof client.CreateChannel.post>[1]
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
  const mutationDefaults = getPostCreateChannelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCreateRecordingConfigurationMutationKey() {
  return ['CreateRecordingConfiguration', '/CreateRecordingConfiguration', 'POST'] as const
}

export function getPostCreateRecordingConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.CreateRecordingConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.CreateRecordingConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.CreateRecordingConfiguration.post>[0]
      options?: Parameters<typeof client.CreateRecordingConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateRecordingConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CreateRecordingConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCreateRecordingConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.CreateRecordingConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.CreateRecordingConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.CreateRecordingConfiguration.post>[0]
            options?: Parameters<typeof client.CreateRecordingConfiguration.post>[1]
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
  const mutationDefaults = getPostCreateRecordingConfigurationMutationOptions<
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

export function getPostCreateStreamKeyMutationKey() {
  return ['CreateStreamKey', '/CreateStreamKey', 'POST'] as const
}

export function getPostCreateStreamKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateStreamKey.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CreateStreamKey.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CreateStreamKey.post>[0]
      options?: Parameters<typeof client.CreateStreamKey.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateStreamKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CreateStreamKey.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCreateStreamKey<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateStreamKey.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.CreateStreamKey.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.CreateStreamKey.post>[0]
            options?: Parameters<typeof client.CreateStreamKey.post>[1]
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
  const mutationDefaults = getPostCreateStreamKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDeleteChannelMutationKey() {
  return ['DeleteChannel', '/DeleteChannel', 'POST'] as const
}

export function getPostDeleteChannelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteChannel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DeleteChannel.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DeleteChannel.post>[0]
      options?: Parameters<typeof client.DeleteChannel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DeleteChannel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeleteChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteChannel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.DeleteChannel.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.DeleteChannel.post>[0]
            options?: Parameters<typeof client.DeleteChannel.post>[1]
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
  const mutationDefaults = getPostDeleteChannelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDeletePlaybackKeyPairMutationKey() {
  return ['DeletePlaybackKeyPair', '/DeletePlaybackKeyPair', 'POST'] as const
}

export function getPostDeletePlaybackKeyPairMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DeletePlaybackKeyPair.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DeletePlaybackKeyPair.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DeletePlaybackKeyPair.post>[0]
      options?: Parameters<typeof client.DeletePlaybackKeyPair.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeletePlaybackKeyPairMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DeletePlaybackKeyPair.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeletePlaybackKeyPair<
  TError = Exclude<Awaited<ReturnType<typeof client.DeletePlaybackKeyPair.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DeletePlaybackKeyPair.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DeletePlaybackKeyPair.post>[0]
            options?: Parameters<typeof client.DeletePlaybackKeyPair.post>[1]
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
  const mutationDefaults = getPostDeletePlaybackKeyPairMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDeleteRecordingConfigurationMutationKey() {
  return ['DeleteRecordingConfiguration', '/DeleteRecordingConfiguration', 'POST'] as const
}

export function getPostDeleteRecordingConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DeleteRecordingConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.DeleteRecordingConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.DeleteRecordingConfiguration.post>[0]
      options?: Parameters<typeof client.DeleteRecordingConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteRecordingConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DeleteRecordingConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeleteRecordingConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DeleteRecordingConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DeleteRecordingConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DeleteRecordingConfiguration.post>[0]
            options?: Parameters<typeof client.DeleteRecordingConfiguration.post>[1]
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
  const mutationDefaults = getPostDeleteRecordingConfigurationMutationOptions<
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

export function getPostDeleteStreamKeyMutationKey() {
  return ['DeleteStreamKey', '/DeleteStreamKey', 'POST'] as const
}

export function getPostDeleteStreamKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteStreamKey.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DeleteStreamKey.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DeleteStreamKey.post>[0]
      options?: Parameters<typeof client.DeleteStreamKey.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteStreamKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DeleteStreamKey.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeleteStreamKey<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteStreamKey.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.DeleteStreamKey.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.DeleteStreamKey.post>[0]
            options?: Parameters<typeof client.DeleteStreamKey.post>[1]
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
  const mutationDefaults = getPostDeleteStreamKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGetChannelMutationKey() {
  return ['GetChannel', '/GetChannel', 'POST'] as const
}

export function getPostGetChannelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GetChannel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.GetChannel.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.GetChannel.post>[0]
      options?: Parameters<typeof client.GetChannel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GetChannel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.GetChannel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.GetChannel.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.GetChannel.post>[0]
            options?: Parameters<typeof client.GetChannel.post>[1]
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
  const mutationDefaults = getPostGetChannelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGetPlaybackKeyPairMutationKey() {
  return ['GetPlaybackKeyPair', '/GetPlaybackKeyPair', 'POST'] as const
}

export function getPostGetPlaybackKeyPairMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GetPlaybackKeyPair.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.GetPlaybackKeyPair.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.GetPlaybackKeyPair.post>[0]
      options?: Parameters<typeof client.GetPlaybackKeyPair.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetPlaybackKeyPairMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GetPlaybackKeyPair.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetPlaybackKeyPair<
  TError = Exclude<Awaited<ReturnType<typeof client.GetPlaybackKeyPair.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.GetPlaybackKeyPair.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.GetPlaybackKeyPair.post>[0]
            options?: Parameters<typeof client.GetPlaybackKeyPair.post>[1]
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
  const mutationDefaults = getPostGetPlaybackKeyPairMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGetRecordingConfigurationMutationKey() {
  return ['GetRecordingConfiguration', '/GetRecordingConfiguration', 'POST'] as const
}

export function getPostGetRecordingConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.GetRecordingConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.GetRecordingConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.GetRecordingConfiguration.post>[0]
      options?: Parameters<typeof client.GetRecordingConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetRecordingConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GetRecordingConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetRecordingConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.GetRecordingConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.GetRecordingConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.GetRecordingConfiguration.post>[0]
            options?: Parameters<typeof client.GetRecordingConfiguration.post>[1]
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
  const mutationDefaults = getPostGetRecordingConfigurationMutationOptions<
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

export function getPostGetStreamMutationKey() {
  return ['GetStream', '/GetStream', 'POST'] as const
}

export function getPostGetStreamMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GetStream.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.GetStream.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.GetStream.post>[0]
      options?: Parameters<typeof client.GetStream.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GetStream.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetStream<
  TError = Exclude<Awaited<ReturnType<typeof client.GetStream.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.GetStream.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.GetStream.post>[0]
            options?: Parameters<typeof client.GetStream.post>[1]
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
  const mutationDefaults = getPostGetStreamMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGetStreamKeyMutationKey() {
  return ['GetStreamKey', '/GetStreamKey', 'POST'] as const
}

export function getPostGetStreamKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GetStreamKey.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.GetStreamKey.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.GetStreamKey.post>[0]
      options?: Parameters<typeof client.GetStreamKey.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetStreamKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GetStreamKey.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetStreamKey<
  TError = Exclude<Awaited<ReturnType<typeof client.GetStreamKey.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.GetStreamKey.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.GetStreamKey.post>[0]
            options?: Parameters<typeof client.GetStreamKey.post>[1]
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
  const mutationDefaults = getPostGetStreamKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGetStreamSessionMutationKey() {
  return ['GetStreamSession', '/GetStreamSession', 'POST'] as const
}

export function getPostGetStreamSessionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GetStreamSession.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.GetStreamSession.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.GetStreamSession.post>[0]
      options?: Parameters<typeof client.GetStreamSession.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetStreamSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GetStreamSession.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetStreamSession<
  TError = Exclude<Awaited<ReturnType<typeof client.GetStreamSession.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.GetStreamSession.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.GetStreamSession.post>[0]
            options?: Parameters<typeof client.GetStreamSession.post>[1]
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
  const mutationDefaults = getPostGetStreamSessionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostImportPlaybackKeyPairMutationKey() {
  return ['ImportPlaybackKeyPair', '/ImportPlaybackKeyPair', 'POST'] as const
}

export function getPostImportPlaybackKeyPairMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ImportPlaybackKeyPair.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ImportPlaybackKeyPair.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ImportPlaybackKeyPair.post>[0]
      options?: Parameters<typeof client.ImportPlaybackKeyPair.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImportPlaybackKeyPairMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ImportPlaybackKeyPair.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImportPlaybackKeyPair<
  TError = Exclude<Awaited<ReturnType<typeof client.ImportPlaybackKeyPair.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ImportPlaybackKeyPair.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ImportPlaybackKeyPair.post>[0]
            options?: Parameters<typeof client.ImportPlaybackKeyPair.post>[1]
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
  const mutationDefaults = getPostImportPlaybackKeyPairMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListChannelsMutationKey() {
  return ['ListChannels', '/ListChannels', 'POST'] as const
}

export function getPostListChannelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListChannels.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListChannels.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListChannels.post>[0]
      options?: Parameters<typeof client.ListChannels.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListChannels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.ListChannels.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ListChannels.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ListChannels.post>[0]
            options?: Parameters<typeof client.ListChannels.post>[1]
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
  const mutationDefaults = getPostListChannelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListPlaybackKeyPairsMutationKey() {
  return ['ListPlaybackKeyPairs', '/ListPlaybackKeyPairs', 'POST'] as const
}

export function getPostListPlaybackKeyPairsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListPlaybackKeyPairs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListPlaybackKeyPairs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListPlaybackKeyPairs.post>[0]
      options?: Parameters<typeof client.ListPlaybackKeyPairs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListPlaybackKeyPairsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListPlaybackKeyPairs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListPlaybackKeyPairs<
  TError = Exclude<Awaited<ReturnType<typeof client.ListPlaybackKeyPairs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ListPlaybackKeyPairs.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ListPlaybackKeyPairs.post>[0]
            options?: Parameters<typeof client.ListPlaybackKeyPairs.post>[1]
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
  const mutationDefaults = getPostListPlaybackKeyPairsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListRecordingConfigurationsMutationKey() {
  return ['ListRecordingConfigurations', '/ListRecordingConfigurations', 'POST'] as const
}

export function getPostListRecordingConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListRecordingConfigurations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ListRecordingConfigurations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ListRecordingConfigurations.post>[0]
      options?: Parameters<typeof client.ListRecordingConfigurations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListRecordingConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListRecordingConfigurations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListRecordingConfigurations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListRecordingConfigurations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ListRecordingConfigurations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ListRecordingConfigurations.post>[0]
            options?: Parameters<typeof client.ListRecordingConfigurations.post>[1]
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
  const mutationDefaults = getPostListRecordingConfigurationsMutationOptions<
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

export function getPostListStreamKeysMutationKey() {
  return ['ListStreamKeys', '/ListStreamKeys', 'POST'] as const
}

export function getPostListStreamKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListStreamKeys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListStreamKeys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListStreamKeys.post>[0]
      options?: Parameters<typeof client.ListStreamKeys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListStreamKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListStreamKeys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListStreamKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.ListStreamKeys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ListStreamKeys.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ListStreamKeys.post>[0]
            options?: Parameters<typeof client.ListStreamKeys.post>[1]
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
  const mutationDefaults = getPostListStreamKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListStreamSessionsMutationKey() {
  return ['ListStreamSessions', '/ListStreamSessions', 'POST'] as const
}

export function getPostListStreamSessionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListStreamSessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListStreamSessions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListStreamSessions.post>[0]
      options?: Parameters<typeof client.ListStreamSessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListStreamSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListStreamSessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListStreamSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListStreamSessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ListStreamSessions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ListStreamSessions.post>[0]
            options?: Parameters<typeof client.ListStreamSessions.post>[1]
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
  const mutationDefaults = getPostListStreamSessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListStreamsMutationKey() {
  return ['ListStreams', '/ListStreams', 'POST'] as const
}

export function getPostListStreamsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListStreams.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListStreams.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListStreams.post>[0]
      options?: Parameters<typeof client.ListStreams.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListStreamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListStreams.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListStreams<
  TError = Exclude<Awaited<ReturnType<typeof client.ListStreams.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ListStreams.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ListStreams.post>[0]
            options?: Parameters<typeof client.ListStreams.post>[1]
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
  const mutationDefaults = getPostListStreamsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
) {
  return ['tags', '/tags/{resourceArn}', toValue(params)] as const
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
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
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

export function getPostPutMetadataMutationKey() {
  return ['PutMetadata', '/PutMetadata', 'POST'] as const
}

export function getPostPutMetadataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.PutMetadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.PutMetadata.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.PutMetadata.post>[0]
      options?: Parameters<typeof client.PutMetadata.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPutMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.PutMetadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPutMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.PutMetadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.PutMetadata.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.PutMetadata.post>[0]
            options?: Parameters<typeof client.PutMetadata.post>[1]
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
  const mutationDefaults = getPostPutMetadataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStopStreamMutationKey() {
  return ['StopStream', '/StopStream', 'POST'] as const
}

export function getPostStopStreamMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.StopStream.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.StopStream.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.StopStream.post>[0]
      options?: Parameters<typeof client.StopStream.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStopStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.StopStream.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStopStream<
  TError = Exclude<Awaited<ReturnType<typeof client.StopStream.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.StopStream.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.StopStream.post>[0]
            options?: Parameters<typeof client.StopStream.post>[1]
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
  const mutationDefaults = getPostStopStreamMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUpdateChannelMutationKey() {
  return ['UpdateChannel', '/UpdateChannel', 'POST'] as const
}

export function getPostUpdateChannelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateChannel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.UpdateChannel.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.UpdateChannel.post>[0]
      options?: Parameters<typeof client.UpdateChannel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UpdateChannel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUpdateChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateChannel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.UpdateChannel.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.UpdateChannel.post>[0]
            options?: Parameters<typeof client.UpdateChannel.post>[1]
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
  const mutationDefaults = getPostUpdateChannelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
