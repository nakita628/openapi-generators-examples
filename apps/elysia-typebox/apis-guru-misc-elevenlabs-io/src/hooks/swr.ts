import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getGetV1HistoryKey() {
  return ['v1', '/v1/history'] as const
}

export function useGetV1History<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.history.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.history.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1HistoryKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.history.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1History<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.history.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.history.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1HistoryKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.history.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1HistoryDeleteKey() {
  return ['v1', '/v1/history/delete', 'POST'] as const
}

export function usePostV1HistoryDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.history.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.history.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.history.delete.post>[0]
      options?: Parameters<typeof client.v1.history.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1HistoryDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.history.delete.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.history.delete.post>[0]
        options?: Parameters<typeof client.v1.history.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.history.delete.post>[0]
            options?: Parameters<typeof client.v1.history.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.history.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1HistoryDownloadKey() {
  return ['v1', '/v1/history/download', 'POST'] as const
}

export function usePostV1HistoryDownload<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.history.download.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.history.download.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.history.download.post>[0]
      options?: Parameters<typeof client.v1.history.download.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1HistoryDownloadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.history.download.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.history.download.post>[0]
        options?: Parameters<typeof client.v1.history.download.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.history.download.post>[0]
            options?: Parameters<typeof client.v1.history.download.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.history.download.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1HistoryHistoryItemIdKey() {
  return ['v1', '/v1/history/{history_item_id}', 'DELETE'] as const
}

export function useDeleteV1HistoryHistoryItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.history>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.history>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.history>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.history>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.history>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1HistoryHistoryItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.history>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.history>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.history>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.history>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.history>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.history(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1HistoryHistoryItemIdAudioKey(
  params: Parameters<typeof client.v1.history>[0],
) {
  return ['v1', '/v1/history/{history_item_id}/audio', params] as const
}

export function useGetV1HistoryHistoryItemIdAudio<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.history>['audio']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.history>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.history>['audio']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.history>['audio']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1HistoryHistoryItemIdAudioKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.history>['audio']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.history(params).audio.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1HistoryHistoryItemIdAudio<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.history>['audio']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.history>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.history>['audio']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.history>['audio']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1HistoryHistoryItemIdAudioKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.history>['audio']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.history(params).audio.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1TextToSpeechVoiceIdKey() {
  return ['v1', '/v1/text-to-speech/{voice_id}', 'POST'] as const
}

export function usePostV1TextToSpeechVoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['text-to-speech']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['text-to-speech']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['text-to-speech']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1)['text-to-speech']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['text-to-speech']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TextToSpeechVoiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['text-to-speech']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1)['text-to-speech']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['text-to-speech']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v1)['text-to-speech']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['text-to-speech']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['text-to-speech'](params).post(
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

export function getPostV1TextToSpeechVoiceIdStreamKey() {
  return ['v1', '/v1/text-to-speech/{voice_id}/stream', 'POST'] as const
}

export function usePostV1TextToSpeechVoiceIdStream<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['text-to-speech']>['stream']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['text-to-speech']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['text-to-speech']>['stream']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1)['text-to-speech']>['stream']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['text-to-speech']>['stream']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TextToSpeechVoiceIdStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['text-to-speech']>['stream']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1)['text-to-speech']>['stream']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['text-to-speech']>['stream']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v1)['text-to-speech']>['stream']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client.v1)['text-to-speech']>['stream']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['text-to-speech'](params).stream.post(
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

export function getGetV1UserKey() {
  return ['v1', '/v1/user'] as const
}

export function useGetV1User<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.user.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.user.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.user.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1UserKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.user.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1User<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.user.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.user.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.user.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1UserKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.user.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1UserSubscriptionKey() {
  return ['v1', '/v1/user/subscription'] as const
}

export function useGetV1UserSubscription<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.user.subscription.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.user.subscription.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.user.subscription.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1UserSubscriptionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.user.subscription.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.user.subscription.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UserSubscription<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.user.subscription.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.user.subscription.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.user.subscription.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1UserSubscriptionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.user.subscription.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.user.subscription.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1VoicesKey() {
  return ['v1', '/v1/voices'] as const
}

export function useGetV1Voices<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.voices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.voices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.voices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1VoicesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.voices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.voices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Voices<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.voices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.voices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.voices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1VoicesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.voices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.voices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1VoicesAddKey() {
  return ['v1', '/v1/voices/add', 'POST'] as const
}

export function usePostV1VoicesAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.voices.add.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.voices.add.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.voices.add.post>[0]
      options?: Parameters<typeof client.v1.voices.add.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1VoicesAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.voices.add.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.voices.add.post>[0]
        options?: Parameters<typeof client.v1.voices.add.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.voices.add.post>[0]
            options?: Parameters<typeof client.v1.voices.add.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.voices.add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1VoicesSettingsDefaultKey() {
  return ['v1', '/v1/voices/settings/default'] as const
}

export function useGetV1VoicesSettingsDefault<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.voices.settings.default.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.voices.settings.default.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.voices.settings.default.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VoicesSettingsDefaultKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.voices.settings.default.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.voices.settings.default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1VoicesSettingsDefault<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.voices.settings.default.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.voices.settings.default.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.voices.settings.default.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VoicesSettingsDefaultKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.voices.settings.default.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.voices.settings.default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1VoicesVoiceIdKey(
  params: Parameters<typeof client.v1.voices>[0],
  options?: Parameters<ReturnType<typeof client.v1.voices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/voices/{voice_id}', params, keyArgs] as const
}

export function useGetV1VoicesVoiceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.voices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.voices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.voices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.voices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VoicesVoiceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.voices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.voices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1VoicesVoiceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.voices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.voices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.voices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.voices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VoicesVoiceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.voices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.voices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1VoicesVoiceIdKey() {
  return ['v1', '/v1/voices/{voice_id}', 'DELETE'] as const
}

export function useDeleteV1VoicesVoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.voices>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.voices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.voices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.voices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.voices>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1VoicesVoiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.voices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.voices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.voices>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.voices>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.voices>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.voices(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1VoicesVoiceIdEditKey() {
  return ['v1', '/v1/voices/{voice_id}/edit', 'POST'] as const
}

export function usePostV1VoicesVoiceIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.voices>['edit']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.voices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.voices>['edit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.voices>['edit']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.voices>['edit']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1VoicesVoiceIdEditKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.voices>['edit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.voices>['edit']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.voices>['edit']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.voices>['edit']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.voices>['edit']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.voices(params).edit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1VoicesVoiceIdSamplesSampleIdKey() {
  return ['v1', '/v1/voices/{voice_id}/samples/{sample_id}', 'DELETE'] as const
}

export function useDeleteV1VoicesVoiceIdSamplesSampleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.voices>['samples']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.voices>[0],
  params2: Parameters<ReturnType<typeof client.v1.voices>['samples']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.voices>['samples']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.voices>['samples']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.voices>['samples']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1VoicesVoiceIdSamplesSampleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.voices>['samples']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.voices>['samples']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.voices>['samples']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.voices>['samples']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.voices>['samples']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .voices(params)
          .samples(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1VoicesVoiceIdSamplesSampleIdAudioKey(
  params: Parameters<typeof client.v1.voices>[0],
  params2: Parameters<ReturnType<typeof client.v1.voices>['samples']>[0],
) {
  return ['v1', '/v1/voices/{voice_id}/samples/{sample_id}/audio', params, params2] as const
}

export function useGetV1VoicesVoiceIdSamplesSampleIdAudio<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.voices>['samples']>['audio']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.voices>[0],
  params2: Parameters<ReturnType<typeof client.v1.voices>['samples']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.voices>['samples']>['audio']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.voices>['samples']>['audio']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VoicesVoiceIdSamplesSampleIdAudioKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.voices>['samples']>['audio']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .voices(params)
          .samples(params2)
          .audio.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1VoicesVoiceIdSamplesSampleIdAudio<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.voices>['samples']>['audio']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.voices>[0],
  params2: Parameters<ReturnType<typeof client.v1.voices>['samples']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.voices>['samples']>['audio']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.voices>['samples']>['audio']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VoicesVoiceIdSamplesSampleIdAudioKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.voices>['samples']>['audio']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .voices(params)
          .samples(params2)
          .audio.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1VoicesVoiceIdSettingsKey(params: Parameters<typeof client.v1.voices>[0]) {
  return ['v1', '/v1/voices/{voice_id}/settings', params] as const
}

export function useGetV1VoicesVoiceIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.voices>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.voices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.voices>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.voices>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VoicesVoiceIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.voices>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.voices(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1VoicesVoiceIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.voices>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.voices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.voices>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.voices>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VoicesVoiceIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.voices>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.voices(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1VoicesVoiceIdSettingsEditKey() {
  return ['v1', '/v1/voices/{voice_id}/settings/edit', 'POST'] as const
}

export function usePostV1VoicesVoiceIdSettingsEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.voices>['settings']['edit']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.voices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.voices>['settings']['edit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.voices>['settings']['edit']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.voices>['settings']['edit']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1VoicesVoiceIdSettingsEditKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.voices>['settings']['edit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.voices>['settings']['edit']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.voices>['settings']['edit']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.voices>['settings']['edit']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.voices>['settings']['edit']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .voices(params)
          .settings.edit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
