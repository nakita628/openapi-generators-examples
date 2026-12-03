import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAdminKey() {
  return ['admin'] as const
}

export function getAuthKey() {
  return ['auth'] as const
}

export function getChatKey() {
  return ['chat'] as const
}

export function getConfigKey() {
  return ['config'] as const
}

export function getEmojiKey() {
  return ['emoji'] as const
}

export function getFederationKey() {
  return ['federation'] as const
}

export function getFollowersKey() {
  return ['followers'] as const
}

export function getIntegrationsKey() {
  return ['integrations'] as const
}

export function getMetricsKey() {
  return ['metrics'] as const
}

export function getModerationKey() {
  return ['moderation'] as const
}

export function getNotificationsKey() {
  return ['notifications'] as const
}

export function getPingKey() {
  return ['ping'] as const
}

export function getRemotefollowKey() {
  return ['remotefollow'] as const
}

export function getSocialplatformsKey() {
  return ['socialplatforms'] as const
}

export function getStatusKey() {
  return ['status'] as const
}

export function getVideoKey() {
  return ['video'] as const
}

export function getYpKey() {
  return ['yp'] as const
}

export function getGetStatusKey() {
  return ['status', '/status'] as const
}

export function useGetStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEmojiKey() {
  return ['emoji', '/emoji'] as const
}

export function useGetEmoji<
  TError = Exclude<Awaited<ReturnType<typeof client.emoji.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.emoji.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.emoji.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetEmojiKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.emoji.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.emoji.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEmoji<
  TError = Exclude<Awaited<ReturnType<typeof client.emoji.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.emoji.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.emoji.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetEmojiKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.emoji.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.emoji.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChatKey(options: Parameters<typeof client.chat.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat', keyArgs] as const
}

export function useGetChat<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.chat.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.chat.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetChatKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.chat.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.chat.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChat<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.chat.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.chat.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetChatKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.chat.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.chat.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostChatRegisterKey() {
  return ['chat', '/chat/register', 'POST'] as const
}

export function usePostChatRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.register.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.chat.register.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.chat.register.post>[0]
      options?: Parameters<typeof client.chat.register.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChatRegisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.chat.register.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.chat.register.post>[0]
        options?: Parameters<typeof client.chat.register.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.chat.register.post>[0]
            options?: Parameters<typeof client.chat.register.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.chat.register.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsChatRegisterKey() {
  return ['chat', '/chat/register', 'OPTIONS'] as const
}

export function useOptionsChatRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.register.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.chat.register.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.chat.register.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsChatRegisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.chat.register.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.chat.register.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.chat.register.options>[0] } },
      ) => {
        const { data, error } = await client.chat.register.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChatMessagevisibilityKey() {
  return ['chat', '/chat/messagevisibility', 'POST'] as const
}

export function usePostChatMessagevisibility<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.messagevisibility.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.chat.messagevisibility.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.chat.messagevisibility.post>[0]
      options: Parameters<typeof client.chat.messagevisibility.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChatMessagevisibilityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.chat.messagevisibility.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.chat.messagevisibility.post>[0]
        options: Parameters<typeof client.chat.messagevisibility.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.chat.messagevisibility.post>[0]
            options: Parameters<typeof client.chat.messagevisibility.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.chat.messagevisibility.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChatUsersSetenabledKey() {
  return ['chat', '/chat/users/setenabled', 'POST'] as const
}

export function usePostChatUsersSetenabled<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.users.setenabled.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.chat.users.setenabled.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.chat.users.setenabled.post>[0]
      options: Parameters<typeof client.chat.users.setenabled.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChatUsersSetenabledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.chat.users.setenabled.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.chat.users.setenabled.post>[0]
        options: Parameters<typeof client.chat.users.setenabled.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.chat.users.setenabled.post>[0]
            options: Parameters<typeof client.chat.users.setenabled.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.chat.users.setenabled.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConfigKey() {
  return ['config', '/config'] as const
}

export function useGetConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConfigKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConfigKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetYpKey() {
  return ['yp', '/yp'] as const
}

export function useGetYp<
  TError = Exclude<Awaited<ReturnType<typeof client.yp.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.yp.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.yp.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetYpKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<Extract<Awaited<ReturnType<typeof client.yp.get>>, { error: null }>['data'], TError>(
      swrKey,
      async () => {
        const { data, error } = await client.yp.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYp<
  TError = Exclude<Awaited<ReturnType<typeof client.yp.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.yp.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.yp.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetYpKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.yp.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.yp.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSocialplatformsKey() {
  return ['socialplatforms', '/socialplatforms'] as const
}

export function useGetSocialplatforms<
  TError = Exclude<Awaited<ReturnType<typeof client.socialplatforms.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.socialplatforms.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.socialplatforms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSocialplatformsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.socialplatforms.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.socialplatforms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSocialplatforms<
  TError = Exclude<Awaited<ReturnType<typeof client.socialplatforms.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.socialplatforms.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.socialplatforms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSocialplatformsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.socialplatforms.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.socialplatforms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVideoVariantsKey() {
  return ['video', '/video/variants'] as const
}

export function useGetVideoVariants<
  TError = Exclude<Awaited<ReturnType<typeof client.video.variants.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.video.variants.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.video.variants.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVideoVariantsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.video.variants.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.video.variants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVideoVariants<
  TError = Exclude<Awaited<ReturnType<typeof client.video.variants.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.video.variants.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.video.variants.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVideoVariantsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.video.variants.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.video.variants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPingKey() {
  return ['ping', '/ping'] as const
}

export function useGetPing<
  TError = Exclude<Awaited<ReturnType<typeof client.ping.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ping.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetPingKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPing<
  TError = Exclude<Awaited<ReturnType<typeof client.ping.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ping.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetPingKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRemotefollowKey() {
  return ['remotefollow', '/remotefollow', 'POST'] as const
}

export function usePostRemotefollow<
  TError = Exclude<Awaited<ReturnType<typeof client.remotefollow.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.remotefollow.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.remotefollow.post>[0]
      options?: Parameters<typeof client.remotefollow.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRemotefollowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.remotefollow.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.remotefollow.post>[0]
        options?: Parameters<typeof client.remotefollow.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.remotefollow.post>[0]
            options?: Parameters<typeof client.remotefollow.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.remotefollow.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFollowersKey(options?: Parameters<typeof client.followers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['followers', '/followers', keyArgs] as const
}

export function useGetFollowers<
  TError = Exclude<Awaited<ReturnType<typeof client.followers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.followers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.followers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFollowersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.followers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.followers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFollowers<
  TError = Exclude<Awaited<ReturnType<typeof client.followers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.followers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.followers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFollowersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.followers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.followers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetricsCmcdKey(options?: Parameters<typeof client.metrics.cmcd.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics/cmcd', keyArgs] as const
}

export function useGetMetricsCmcd<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.cmcd.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.metrics.cmcd.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.metrics.cmcd.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsCmcdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.metrics.cmcd.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.cmcd.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetricsCmcd<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.cmcd.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.metrics.cmcd.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.metrics.cmcd.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricsCmcdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.metrics.cmcd.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.cmcd.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMetricsCmcdKey() {
  return ['metrics', '/metrics/cmcd', 'POST'] as const
}

export function usePostMetricsCmcd<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.cmcd.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.metrics.cmcd.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.metrics.cmcd.post>[0]
      options?: Parameters<typeof client.metrics.cmcd.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetricsCmcdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.metrics.cmcd.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.metrics.cmcd.post>[0]
        options?: Parameters<typeof client.metrics.cmcd.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.metrics.cmcd.post>[0]
            options?: Parameters<typeof client.metrics.cmcd.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.metrics.cmcd.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsMetricsCmcdKey() {
  return ['metrics', '/metrics/cmcd', 'OPTIONS'] as const
}

export function useOptionsMetricsCmcd<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.cmcd.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.metrics.cmcd.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.metrics.cmcd.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsMetricsCmcdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.metrics.cmcd.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.metrics.cmcd.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.metrics.cmcd.options>[0] } },
      ) => {
        const { data, error } = await client.metrics.cmcd.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMetricsPlaybackKey() {
  return ['metrics', '/metrics/playback', 'POST'] as const
}

export function usePostMetricsPlayback<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.playback.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.metrics.playback.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.metrics.playback.post>[0]
      options?: Parameters<typeof client.metrics.playback.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetricsPlaybackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.metrics.playback.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.metrics.playback.post>[0]
        options?: Parameters<typeof client.metrics.playback.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.metrics.playback.post>[0]
            options?: Parameters<typeof client.metrics.playback.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.metrics.playback.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNotificationsRegisterKey() {
  return ['notifications', '/notifications/register', 'POST'] as const
}

export function usePostNotificationsRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.register.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.notifications.register.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.notifications.register.post>[0]
      options: Parameters<typeof client.notifications.register.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNotificationsRegisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.notifications.register.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.notifications.register.post>[0]
        options: Parameters<typeof client.notifications.register.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.notifications.register.post>[0]
            options: Parameters<typeof client.notifications.register.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.notifications.register.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminStatusKey() {
  return ['admin', '/admin/status'] as const
}

export function useGetAdminStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.admin.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.admin.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsAdminStatusKey() {
  return ['admin', '/admin/status', 'OPTIONS'] as const
}

export function useOptionsAdminStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.status.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.status.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.status.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.status.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.status.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.status.options>[0] } },
      ) => {
        const { data, error } = await client.admin.status.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminDisconnectKey() {
  return ['admin', '/admin/disconnect', 'POST'] as const
}

export function usePostAdminDisconnect<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.disconnect.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.disconnect.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.admin.disconnect.post>[0]
      options?: Parameters<typeof client.admin.disconnect.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDisconnectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.disconnect.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.admin.disconnect.post>[0]
        options?: Parameters<typeof client.admin.disconnect.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.admin.disconnect.post>[0]
            options?: Parameters<typeof client.admin.disconnect.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.disconnect.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminDisconnectKey() {
  return ['admin', '/admin/disconnect', 'OPTIONS'] as const
}

export function useOptionsAdminDisconnect<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.disconnect.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.disconnect.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.disconnect.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminDisconnectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.disconnect.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.disconnect.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.disconnect.options>[0] } },
      ) => {
        const { data, error } = await client.admin.disconnect.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminServerconfigKey() {
  return ['admin', '/admin/serverconfig'] as const
}

export function useGetAdminServerconfig<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.serverconfig.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.serverconfig.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.serverconfig.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminServerconfigKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.admin.serverconfig.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.serverconfig.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminServerconfig<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.serverconfig.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.serverconfig.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.serverconfig.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminServerconfigKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.admin.serverconfig.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.serverconfig.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsAdminServerconfigKey() {
  return ['admin', '/admin/serverconfig', 'OPTIONS'] as const
}

export function useOptionsAdminServerconfig<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.serverconfig.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.serverconfig.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.serverconfig.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminServerconfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.serverconfig.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.serverconfig.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.serverconfig.options>[0] } },
      ) => {
        const { data, error } = await client.admin.serverconfig.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminViewersOverTimeKey(
  options?: Parameters<typeof client.admin.viewersOverTime.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/viewersOverTime', keyArgs] as const
}

export function useGetAdminViewersOverTime<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.viewersOverTime.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.viewersOverTime.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.viewersOverTime.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminViewersOverTimeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.admin.viewersOverTime.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.viewersOverTime.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminViewersOverTime<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.viewersOverTime.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.viewersOverTime.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.viewersOverTime.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminViewersOverTimeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.admin.viewersOverTime.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.viewersOverTime.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsAdminViewersOverTimeKey() {
  return ['admin', '/admin/viewersOverTime', 'OPTIONS'] as const
}

export function useOptionsAdminViewersOverTime<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.viewersOverTime.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.viewersOverTime.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.viewersOverTime.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminViewersOverTimeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.viewersOverTime.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.viewersOverTime.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.viewersOverTime.options>[0] } },
      ) => {
        const { data, error } = await client.admin.viewersOverTime.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminViewersKey() {
  return ['admin', '/admin/viewers'] as const
}

export function useGetAdminViewers<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.viewers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.viewers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.viewers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminViewersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.admin.viewers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.viewers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminViewers<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.viewers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.viewers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.viewers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminViewersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.admin.viewers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.viewers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsAdminViewersKey() {
  return ['admin', '/admin/viewers', 'OPTIONS'] as const
}

export function useOptionsAdminViewers<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.viewers.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.viewers.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.viewers.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminViewersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.viewers.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.viewers.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.viewers.options>[0] } },
      ) => {
        const { data, error } = await client.admin.viewers.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminViewersPlaybackKey() {
  return ['admin', '/admin/viewers/playback'] as const
}

export function useGetAdminViewersPlayback<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.viewers.playback.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.viewers.playback.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.viewers.playback.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminViewersPlaybackKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.admin.viewers.playback.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.viewers.playback.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminViewersPlayback<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.viewers.playback.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.viewers.playback.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.viewers.playback.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminViewersPlaybackKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.admin.viewers.playback.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.viewers.playback.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsAdminViewersPlaybackKey() {
  return ['admin', '/admin/viewers/playback', 'OPTIONS'] as const
}

export function useOptionsAdminViewersPlayback<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.viewers.playback.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.viewers.playback.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.viewers.playback.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminViewersPlaybackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.viewers.playback.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.viewers.playback.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.viewers.playback.options>[0] } },
      ) => {
        const { data, error } = await client.admin.viewers.playback.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminHardwarestatsKey() {
  return ['admin', '/admin/hardwarestats'] as const
}

export function useGetAdminHardwarestats<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.hardwarestats.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.hardwarestats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.hardwarestats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminHardwarestatsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.admin.hardwarestats.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.hardwarestats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminHardwarestats<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.hardwarestats.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.hardwarestats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.hardwarestats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminHardwarestatsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.admin.hardwarestats.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.hardwarestats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsAdminHardwarestatsKey() {
  return ['admin', '/admin/hardwarestats', 'OPTIONS'] as const
}

export function useOptionsAdminHardwarestats<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.hardwarestats.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.hardwarestats.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.hardwarestats.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminHardwarestatsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.hardwarestats.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.hardwarestats.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.hardwarestats.options>[0] } },
      ) => {
        const { data, error } = await client.admin.hardwarestats.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminChatClientsKey() {
  return ['admin', '/admin/chat/clients'] as const
}

export function useGetAdminChatClients<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.chat.clients.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.chat.clients.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.chat.clients.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminChatClientsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.admin.chat.clients.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.chat.clients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminChatClients<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.chat.clients.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.chat.clients.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.chat.clients.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminChatClientsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.admin.chat.clients.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.chat.clients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsAdminChatClientsKey() {
  return ['admin', '/admin/chat/clients', 'OPTIONS'] as const
}

export function useOptionsAdminChatClients<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.chat.clients.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.chat.clients.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.chat.clients.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminChatClientsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.chat.clients.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.chat.clients.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.chat.clients.options>[0] } },
      ) => {
        const { data, error } = await client.admin.chat.clients.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminChatMessagesKey() {
  return ['admin', '/admin/chat/messages'] as const
}

export function useGetAdminChatMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.chat.messages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.chat.messages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.chat.messages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminChatMessagesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.admin.chat.messages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.chat.messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminChatMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.chat.messages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.chat.messages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.chat.messages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminChatMessagesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.admin.chat.messages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.chat.messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsAdminChatMessagesKey() {
  return ['admin', '/admin/chat/messages', 'OPTIONS'] as const
}

export function useOptionsAdminChatMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.chat.messages.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.messages.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.chat.messages.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminChatMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.chat.messages.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.chat.messages.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.chat.messages.options>[0] } },
      ) => {
        const { data, error } = await client.admin.chat.messages.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminChatMessagevisibilityKey() {
  return ['admin', '/admin/chat/messagevisibility', 'POST'] as const
}

export function usePostAdminChatMessagevisibility<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.messagevisibility.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.messagevisibility.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.chat.messagevisibility.post>[0]
      options?: Parameters<typeof client.admin.chat.messagevisibility.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminChatMessagevisibilityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.chat.messagevisibility.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.chat.messagevisibility.post>[0]
        options?: Parameters<typeof client.admin.chat.messagevisibility.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.chat.messagevisibility.post>[0]
            options?: Parameters<typeof client.admin.chat.messagevisibility.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.chat.messagevisibility.post(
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

export function getOptionsAdminChatMessagevisibilityKey() {
  return ['admin', '/admin/chat/messagevisibility', 'OPTIONS'] as const
}

export function useOptionsAdminChatMessagevisibility<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.messagevisibility.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.messagevisibility.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.chat.messagevisibility.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminChatMessagevisibilityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.chat.messagevisibility.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.chat.messagevisibility.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.chat.messagevisibility.options>[0] } },
      ) => {
        const { data, error } = await client.admin.chat.messagevisibility.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminChatUsersSetenabledKey() {
  return ['admin', '/admin/chat/users/setenabled', 'POST'] as const
}

export function usePostAdminChatUsersSetenabled<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.setenabled.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.setenabled.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.chat.users.setenabled.post>[0]
      options?: Parameters<typeof client.admin.chat.users.setenabled.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminChatUsersSetenabledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.chat.users.setenabled.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.chat.users.setenabled.post>[0]
        options?: Parameters<typeof client.admin.chat.users.setenabled.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.chat.users.setenabled.post>[0]
            options?: Parameters<typeof client.admin.chat.users.setenabled.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.chat.users.setenabled.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminChatUsersSetenabledKey() {
  return ['admin', '/admin/chat/users/setenabled', 'OPTIONS'] as const
}

export function useOptionsAdminChatUsersSetenabled<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.setenabled.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.setenabled.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.chat.users.setenabled.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminChatUsersSetenabledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.chat.users.setenabled.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.chat.users.setenabled.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.chat.users.setenabled.options>[0] } },
      ) => {
        const { data, error } = await client.admin.chat.users.setenabled.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminChatUsersDisabledKey() {
  return ['admin', '/admin/chat/users/disabled'] as const
}

export function useGetAdminChatUsersDisabled<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.chat.users.disabled.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.disabled.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.chat.users.disabled.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminChatUsersDisabledKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.admin.chat.users.disabled.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.chat.users.disabled.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminChatUsersDisabled<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.chat.users.disabled.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.disabled.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.chat.users.disabled.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminChatUsersDisabledKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.admin.chat.users.disabled.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.chat.users.disabled.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsAdminChatUsersDisabledKey() {
  return ['admin', '/admin/chat/users/disabled', 'OPTIONS'] as const
}

export function useOptionsAdminChatUsersDisabled<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.disabled.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.disabled.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.chat.users.disabled.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminChatUsersDisabledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.chat.users.disabled.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.chat.users.disabled.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.chat.users.disabled.options>[0] } },
      ) => {
        const { data, error } = await client.admin.chat.users.disabled.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminChatUsersIpbansCreateKey() {
  return ['admin', '/admin/chat/users/ipbans/create', 'POST'] as const
}

export function usePostAdminChatUsersIpbansCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.ipbans.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.ipbans.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.chat.users.ipbans.create.post>[0]
      options?: Parameters<typeof client.admin.chat.users.ipbans.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminChatUsersIpbansCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.chat.users.ipbans.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.chat.users.ipbans.create.post>[0]
        options?: Parameters<typeof client.admin.chat.users.ipbans.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.chat.users.ipbans.create.post>[0]
            options?: Parameters<typeof client.admin.chat.users.ipbans.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.chat.users.ipbans.create.post(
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

export function getOptionsAdminChatUsersIpbansCreateKey() {
  return ['admin', '/admin/chat/users/ipbans/create', 'OPTIONS'] as const
}

export function useOptionsAdminChatUsersIpbansCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.ipbans.create.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.ipbans.create.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.chat.users.ipbans.create.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminChatUsersIpbansCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.chat.users.ipbans.create.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.chat.users.ipbans.create.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: { options?: Parameters<typeof client.admin.chat.users.ipbans.create.options>[0] }
        },
      ) => {
        const { data, error } = await client.admin.chat.users.ipbans.create.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminChatUsersIpbansRemoveKey() {
  return ['admin', '/admin/chat/users/ipbans/remove', 'POST'] as const
}

export function usePostAdminChatUsersIpbansRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.ipbans.remove.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.ipbans.remove.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.chat.users.ipbans.remove.post>[0]
      options?: Parameters<typeof client.admin.chat.users.ipbans.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminChatUsersIpbansRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.chat.users.ipbans.remove.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.chat.users.ipbans.remove.post>[0]
        options?: Parameters<typeof client.admin.chat.users.ipbans.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.chat.users.ipbans.remove.post>[0]
            options?: Parameters<typeof client.admin.chat.users.ipbans.remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.chat.users.ipbans.remove.post(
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

export function getOptionsAdminChatUsersIpbansRemoveKey() {
  return ['admin', '/admin/chat/users/ipbans/remove', 'OPTIONS'] as const
}

export function useOptionsAdminChatUsersIpbansRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.ipbans.remove.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.ipbans.remove.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.chat.users.ipbans.remove.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminChatUsersIpbansRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.chat.users.ipbans.remove.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.chat.users.ipbans.remove.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: { options?: Parameters<typeof client.admin.chat.users.ipbans.remove.options>[0] }
        },
      ) => {
        const { data, error } = await client.admin.chat.users.ipbans.remove.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminChatUsersIpbansKey() {
  return ['admin', '/admin/chat/users/ipbans'] as const
}

export function useGetAdminChatUsersIpbans<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.chat.users.ipbans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.ipbans.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.chat.users.ipbans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminChatUsersIpbansKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.admin.chat.users.ipbans.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.chat.users.ipbans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminChatUsersIpbans<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.chat.users.ipbans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.ipbans.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.chat.users.ipbans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminChatUsersIpbansKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.admin.chat.users.ipbans.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.chat.users.ipbans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsAdminChatUsersIpbansKey() {
  return ['admin', '/admin/chat/users/ipbans', 'OPTIONS'] as const
}

export function useOptionsAdminChatUsersIpbans<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.ipbans.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.ipbans.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.chat.users.ipbans.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminChatUsersIpbansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.chat.users.ipbans.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.chat.users.ipbans.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.chat.users.ipbans.options>[0] } },
      ) => {
        const { data, error } = await client.admin.chat.users.ipbans.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminChatUsersSetmoderatorKey() {
  return ['admin', '/admin/chat/users/setmoderator', 'POST'] as const
}

export function usePostAdminChatUsersSetmoderator<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.setmoderator.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.setmoderator.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.chat.users.setmoderator.post>[0]
      options?: Parameters<typeof client.admin.chat.users.setmoderator.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminChatUsersSetmoderatorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.chat.users.setmoderator.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.chat.users.setmoderator.post>[0]
        options?: Parameters<typeof client.admin.chat.users.setmoderator.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.chat.users.setmoderator.post>[0]
            options?: Parameters<typeof client.admin.chat.users.setmoderator.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.chat.users.setmoderator.post(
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

export function getOptionsAdminChatUsersSetmoderatorKey() {
  return ['admin', '/admin/chat/users/setmoderator', 'OPTIONS'] as const
}

export function useOptionsAdminChatUsersSetmoderator<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.setmoderator.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.setmoderator.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.chat.users.setmoderator.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminChatUsersSetmoderatorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.chat.users.setmoderator.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.chat.users.setmoderator.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: { options?: Parameters<typeof client.admin.chat.users.setmoderator.options>[0] }
        },
      ) => {
        const { data, error } = await client.admin.chat.users.setmoderator.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminChatUsersModeratorsKey() {
  return ['admin', '/admin/chat/users/moderators'] as const
}

export function useGetAdminChatUsersModerators<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.moderators.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.moderators.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.chat.users.moderators.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminChatUsersModeratorsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.admin.chat.users.moderators.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.chat.users.moderators.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminChatUsersModerators<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.moderators.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.moderators.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.chat.users.moderators.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminChatUsersModeratorsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.admin.chat.users.moderators.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.chat.users.moderators.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsAdminChatUsersModeratorsKey() {
  return ['admin', '/admin/chat/users/moderators', 'OPTIONS'] as const
}

export function useOptionsAdminChatUsersModerators<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.chat.users.moderators.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.chat.users.moderators.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.chat.users.moderators.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminChatUsersModeratorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.chat.users.moderators.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.chat.users.moderators.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.chat.users.moderators.options>[0] } },
      ) => {
        const { data, error } = await client.admin.chat.users.moderators.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminUsersKey(options?: Parameters<typeof client.admin.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/users', keyArgs] as const
}

export function useGetAdminUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsAdminUsersKey() {
  return ['admin', '/admin/users', 'OPTIONS'] as const
}

export function useOptionsAdminUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.users.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.users.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.users.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.users.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.users.options>[0] } },
      ) => {
        const { data, error } = await client.admin.users.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminUsersDeleteKey() {
  return ['admin', '/admin/users/delete', 'POST'] as const
}

export function usePostAdminUsersDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.users.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.users.delete.post>[0]
      options?: Parameters<typeof client.admin.users.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminUsersDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.users.delete.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.users.delete.post>[0]
        options?: Parameters<typeof client.admin.users.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.users.delete.post>[0]
            options?: Parameters<typeof client.admin.users.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.users.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminUsersDeleteKey() {
  return ['admin', '/admin/users/delete', 'OPTIONS'] as const
}

export function useOptionsAdminUsersDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.delete.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.users.delete.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.users.delete.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminUsersDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.users.delete.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.users.delete.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.users.delete.options>[0] } },
      ) => {
        const { data, error } = await client.admin.users.delete.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminLogsKey() {
  return ['admin', '/admin/logs'] as const
}

export function useGetAdminLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminLogsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.admin.logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminLogsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.admin.logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsAdminLogsKey() {
  return ['admin', '/admin/logs', 'OPTIONS'] as const
}

export function useOptionsAdminLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.logs.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.logs.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.logs.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminLogsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.logs.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.logs.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.logs.options>[0] } },
      ) => {
        const { data, error } = await client.admin.logs.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminLogsWarningsKey() {
  return ['admin', '/admin/logs/warnings'] as const
}

export function useGetAdminLogsWarnings<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.logs.warnings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.logs.warnings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.logs.warnings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminLogsWarningsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.admin.logs.warnings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.logs.warnings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminLogsWarnings<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.logs.warnings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.logs.warnings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.logs.warnings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminLogsWarningsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.admin.logs.warnings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.logs.warnings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsAdminLogsWarningsKey() {
  return ['admin', '/admin/logs/warnings', 'OPTIONS'] as const
}

export function useOptionsAdminLogsWarnings<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.logs.warnings.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.logs.warnings.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.logs.warnings.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminLogsWarningsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.logs.warnings.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.logs.warnings.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.logs.warnings.options>[0] } },
      ) => {
        const { data, error } = await client.admin.logs.warnings.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminFollowersKey(
  options?: Parameters<typeof client.admin.followers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/followers', keyArgs] as const
}

export function useGetAdminFollowers<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.followers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.followers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.followers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminFollowersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.admin.followers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.followers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminFollowers<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.followers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.followers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.followers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminFollowersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.admin.followers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.followers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsAdminFollowersKey() {
  return ['admin', '/admin/followers', 'OPTIONS'] as const
}

export function useOptionsAdminFollowers<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.followers.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.followers.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.followers.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminFollowersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.followers.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.followers.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.followers.options>[0] } },
      ) => {
        const { data, error } = await client.admin.followers.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminFollowersPendingKey() {
  return ['admin', '/admin/followers/pending'] as const
}

export function useGetAdminFollowersPending<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.followers.pending.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.followers.pending.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.followers.pending.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminFollowersPendingKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.admin.followers.pending.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.followers.pending.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminFollowersPending<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.followers.pending.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.followers.pending.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.followers.pending.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminFollowersPendingKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.admin.followers.pending.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.followers.pending.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsAdminFollowersPendingKey() {
  return ['admin', '/admin/followers/pending', 'OPTIONS'] as const
}

export function useOptionsAdminFollowersPending<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.followers.pending.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.followers.pending.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.followers.pending.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminFollowersPendingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.followers.pending.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.followers.pending.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.followers.pending.options>[0] } },
      ) => {
        const { data, error } = await client.admin.followers.pending.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminFollowersBlockedKey() {
  return ['admin', '/admin/followers/blocked'] as const
}

export function useGetAdminFollowersBlocked<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.followers.blocked.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.followers.blocked.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.followers.blocked.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminFollowersBlockedKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.admin.followers.blocked.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.followers.blocked.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminFollowersBlocked<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.followers.blocked.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.followers.blocked.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.followers.blocked.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminFollowersBlockedKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.admin.followers.blocked.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.followers.blocked.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsAdminFollowersBlockedKey() {
  return ['admin', '/admin/followers/blocked', 'OPTIONS'] as const
}

export function useOptionsAdminFollowersBlocked<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.followers.blocked.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.followers.blocked.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.followers.blocked.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminFollowersBlockedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.followers.blocked.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.followers.blocked.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.followers.blocked.options>[0] } },
      ) => {
        const { data, error } = await client.admin.followers.blocked.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminFollowersDirectoryKey() {
  return ['admin', '/admin/followers/directory'] as const
}

export function useGetAdminFollowersDirectory<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.followers.directory.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.followers.directory.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.followers.directory.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminFollowersDirectoryKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.admin.followers.directory.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.followers.directory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminFollowersDirectory<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.followers.directory.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.followers.directory.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.followers.directory.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminFollowersDirectoryKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.admin.followers.directory.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.followers.directory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsAdminFollowersDirectoryKey() {
  return ['admin', '/admin/followers/directory', 'OPTIONS'] as const
}

export function useOptionsAdminFollowersDirectory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.followers.directory.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.followers.directory.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.followers.directory.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminFollowersDirectoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.followers.directory.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.followers.directory.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.followers.directory.options>[0] } },
      ) => {
        const { data, error } = await client.admin.followers.directory.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminFollowersApproveKey() {
  return ['admin', '/admin/followers/approve', 'POST'] as const
}

export function usePostAdminFollowersApprove<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.followers.approve.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.followers.approve.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.followers.approve.post>[0]
      options?: Parameters<typeof client.admin.followers.approve.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminFollowersApproveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.followers.approve.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.followers.approve.post>[0]
        options?: Parameters<typeof client.admin.followers.approve.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.followers.approve.post>[0]
            options?: Parameters<typeof client.admin.followers.approve.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.followers.approve.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminFollowersApproveKey() {
  return ['admin', '/admin/followers/approve', 'OPTIONS'] as const
}

export function useOptionsAdminFollowersApprove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.followers.approve.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.followers.approve.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.followers.approve.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminFollowersApproveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.followers.approve.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.followers.approve.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.followers.approve.options>[0] } },
      ) => {
        const { data, error } = await client.admin.followers.approve.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminFollowersRemoveKey() {
  return ['admin', '/admin/followers/remove', 'POST'] as const
}

export function usePostAdminFollowersRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.followers.remove.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.followers.remove.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.followers.remove.post>[0]
      options?: Parameters<typeof client.admin.followers.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminFollowersRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.followers.remove.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.followers.remove.post>[0]
        options?: Parameters<typeof client.admin.followers.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.followers.remove.post>[0]
            options?: Parameters<typeof client.admin.followers.remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.followers.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminFollowersRemoveKey() {
  return ['admin', '/admin/followers/remove', 'OPTIONS'] as const
}

export function useOptionsAdminFollowersRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.followers.remove.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.followers.remove.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.followers.remove.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminFollowersRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.followers.remove.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.followers.remove.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.followers.remove.options>[0] } },
      ) => {
        const { data, error } = await client.admin.followers.remove.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminEmojiUploadKey() {
  return ['admin', '/admin/emoji/upload', 'POST'] as const
}

export function usePostAdminEmojiUpload<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.emoji.upload.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.emoji.upload.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.emoji.upload.post>[0]
      options?: Parameters<typeof client.admin.emoji.upload.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminEmojiUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.emoji.upload.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.emoji.upload.post>[0]
        options?: Parameters<typeof client.admin.emoji.upload.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.emoji.upload.post>[0]
            options?: Parameters<typeof client.admin.emoji.upload.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.emoji.upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminEmojiUploadKey() {
  return ['admin', '/admin/emoji/upload', 'OPTIONS'] as const
}

export function useOptionsAdminEmojiUpload<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.emoji.upload.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.emoji.upload.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.emoji.upload.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminEmojiUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.emoji.upload.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.emoji.upload.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.emoji.upload.options>[0] } },
      ) => {
        const { data, error } = await client.admin.emoji.upload.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminEmojiDeleteKey() {
  return ['admin', '/admin/emoji/delete', 'POST'] as const
}

export function usePostAdminEmojiDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.emoji.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.emoji.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.emoji.delete.post>[0]
      options?: Parameters<typeof client.admin.emoji.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminEmojiDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.emoji.delete.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.emoji.delete.post>[0]
        options?: Parameters<typeof client.admin.emoji.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.emoji.delete.post>[0]
            options?: Parameters<typeof client.admin.emoji.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.emoji.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminEmojiDeleteKey() {
  return ['admin', '/admin/emoji/delete', 'OPTIONS'] as const
}

export function useOptionsAdminEmojiDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.emoji.delete.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.emoji.delete.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.emoji.delete.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminEmojiDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.emoji.delete.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.emoji.delete.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.emoji.delete.options>[0] } },
      ) => {
        const { data, error } = await client.admin.emoji.delete.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigAdminpassKey() {
  return ['admin', '/admin/config/adminpass', 'POST'] as const
}

export function usePostAdminConfigAdminpass<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.adminpass.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.adminpass.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.adminpass.post>[0]
      options?: Parameters<typeof client.admin.config.adminpass.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigAdminpassKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.adminpass.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.adminpass.post>[0]
        options?: Parameters<typeof client.admin.config.adminpass.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.adminpass.post>[0]
            options?: Parameters<typeof client.admin.config.adminpass.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.adminpass.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminConfigAdminpassKey() {
  return ['admin', '/admin/config/adminpass', 'OPTIONS'] as const
}

export function useOptionsAdminConfigAdminpass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.adminpass.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.adminpass.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.adminpass.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigAdminpassKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.adminpass.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.adminpass.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.config.adminpass.options>[0] } },
      ) => {
        const { data, error } = await client.admin.config.adminpass.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigStreamkeysKey() {
  return ['admin', '/admin/config/streamkeys', 'POST'] as const
}

export function usePostAdminConfigStreamkeys<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.streamkeys.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.streamkeys.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.streamkeys.post>[0]
      options?: Parameters<typeof client.admin.config.streamkeys.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigStreamkeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.streamkeys.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.streamkeys.post>[0]
        options?: Parameters<typeof client.admin.config.streamkeys.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.streamkeys.post>[0]
            options?: Parameters<typeof client.admin.config.streamkeys.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.streamkeys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminConfigStreamkeysKey() {
  return ['admin', '/admin/config/streamkeys', 'OPTIONS'] as const
}

export function useOptionsAdminConfigStreamkeys<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.streamkeys.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.streamkeys.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.streamkeys.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigStreamkeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.streamkeys.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.streamkeys.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.config.streamkeys.options>[0] } },
      ) => {
        const { data, error } = await client.admin.config.streamkeys.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigPagecontentKey() {
  return ['admin', '/admin/config/pagecontent', 'POST'] as const
}

export function usePostAdminConfigPagecontent<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.pagecontent.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.pagecontent.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.pagecontent.post>[0]
      options?: Parameters<typeof client.admin.config.pagecontent.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigPagecontentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.pagecontent.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.pagecontent.post>[0]
        options?: Parameters<typeof client.admin.config.pagecontent.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.pagecontent.post>[0]
            options?: Parameters<typeof client.admin.config.pagecontent.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.pagecontent.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminConfigPagecontentKey() {
  return ['admin', '/admin/config/pagecontent', 'OPTIONS'] as const
}

export function useOptionsAdminConfigPagecontent<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.pagecontent.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.pagecontent.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.pagecontent.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigPagecontentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.pagecontent.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.pagecontent.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.config.pagecontent.options>[0] } },
      ) => {
        const { data, error } = await client.admin.config.pagecontent.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigStreamtitleKey() {
  return ['admin', '/admin/config/streamtitle', 'POST'] as const
}

export function usePostAdminConfigStreamtitle<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.streamtitle.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.streamtitle.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.streamtitle.post>[0]
      options?: Parameters<typeof client.admin.config.streamtitle.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigStreamtitleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.streamtitle.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.streamtitle.post>[0]
        options?: Parameters<typeof client.admin.config.streamtitle.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.streamtitle.post>[0]
            options?: Parameters<typeof client.admin.config.streamtitle.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.streamtitle.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminConfigStreamtitleKey() {
  return ['admin', '/admin/config/streamtitle', 'OPTIONS'] as const
}

export function useOptionsAdminConfigStreamtitle<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.streamtitle.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.streamtitle.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.streamtitle.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigStreamtitleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.streamtitle.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.streamtitle.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.config.streamtitle.options>[0] } },
      ) => {
        const { data, error } = await client.admin.config.streamtitle.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigNameKey() {
  return ['admin', '/admin/config/name', 'POST'] as const
}

export function usePostAdminConfigName<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.name.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.config.name.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.name.post>[0]
      options?: Parameters<typeof client.admin.config.name.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.config.name.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.name.post>[0]
        options?: Parameters<typeof client.admin.config.name.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.name.post>[0]
            options?: Parameters<typeof client.admin.config.name.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.name.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminConfigNameKey() {
  return ['admin', '/admin/config/name', 'OPTIONS'] as const
}

export function useOptionsAdminConfigName<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.name.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.config.name.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.name.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.name.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.name.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.config.name.options>[0] } },
      ) => {
        const { data, error } = await client.admin.config.name.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigServersummaryKey() {
  return ['admin', '/admin/config/serversummary', 'POST'] as const
}

export function usePostAdminConfigServersummary<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.serversummary.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.serversummary.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.serversummary.post>[0]
      options?: Parameters<typeof client.admin.config.serversummary.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigServersummaryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.serversummary.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.serversummary.post>[0]
        options?: Parameters<typeof client.admin.config.serversummary.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.serversummary.post>[0]
            options?: Parameters<typeof client.admin.config.serversummary.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.serversummary.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminConfigServersummaryKey() {
  return ['admin', '/admin/config/serversummary', 'OPTIONS'] as const
}

export function useOptionsAdminConfigServersummary<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.serversummary.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.serversummary.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.serversummary.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigServersummaryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.serversummary.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.serversummary.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.config.serversummary.options>[0] } },
      ) => {
        const { data, error } = await client.admin.config.serversummary.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigOfflinemessageKey() {
  return ['admin', '/admin/config/offlinemessage', 'POST'] as const
}

export function usePostAdminConfigOfflinemessage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.offlinemessage.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.offlinemessage.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.offlinemessage.post>[0]
      options?: Parameters<typeof client.admin.config.offlinemessage.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigOfflinemessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.offlinemessage.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.offlinemessage.post>[0]
        options?: Parameters<typeof client.admin.config.offlinemessage.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.offlinemessage.post>[0]
            options?: Parameters<typeof client.admin.config.offlinemessage.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.offlinemessage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminConfigOfflinemessageKey() {
  return ['admin', '/admin/config/offlinemessage', 'OPTIONS'] as const
}

export function useOptionsAdminConfigOfflinemessage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.offlinemessage.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.offlinemessage.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.offlinemessage.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigOfflinemessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.offlinemessage.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.offlinemessage.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.config.offlinemessage.options>[0] } },
      ) => {
        const { data, error } = await client.admin.config.offlinemessage.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigWelcomemessageKey() {
  return ['admin', '/admin/config/welcomemessage', 'POST'] as const
}

export function usePostAdminConfigWelcomemessage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.welcomemessage.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.welcomemessage.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.welcomemessage.post>[0]
      options?: Parameters<typeof client.admin.config.welcomemessage.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigWelcomemessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.welcomemessage.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.welcomemessage.post>[0]
        options?: Parameters<typeof client.admin.config.welcomemessage.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.welcomemessage.post>[0]
            options?: Parameters<typeof client.admin.config.welcomemessage.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.welcomemessage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminConfigWelcomemessageKey() {
  return ['admin', '/admin/config/welcomemessage', 'OPTIONS'] as const
}

export function useOptionsAdminConfigWelcomemessage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.welcomemessage.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.welcomemessage.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.welcomemessage.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigWelcomemessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.welcomemessage.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.welcomemessage.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.config.welcomemessage.options>[0] } },
      ) => {
        const { data, error } = await client.admin.config.welcomemessage.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigChatDisableKey() {
  return ['admin', '/admin/config/chat/disable', 'POST'] as const
}

export function usePostAdminConfigChatDisable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.disable.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.disable.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.chat.disable.post>[0]
      options?: Parameters<typeof client.admin.config.chat.disable.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigChatDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.chat.disable.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.chat.disable.post>[0]
        options?: Parameters<typeof client.admin.config.chat.disable.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.chat.disable.post>[0]
            options?: Parameters<typeof client.admin.config.chat.disable.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.chat.disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminConfigChatDisableKey() {
  return ['admin', '/admin/config/chat/disable', 'OPTIONS'] as const
}

export function useOptionsAdminConfigChatDisable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.disable.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.disable.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.chat.disable.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigChatDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.chat.disable.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.chat.disable.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.config.chat.disable.options>[0] } },
      ) => {
        const { data, error } = await client.admin.config.chat.disable.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigChatJoinmessagesenabledKey() {
  return ['admin', '/admin/config/chat/joinmessagesenabled', 'POST'] as const
}

export function usePostAdminConfigChatJoinmessagesenabled<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.joinmessagesenabled.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.joinmessagesenabled.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.chat.joinmessagesenabled.post>[0]
      options?: Parameters<typeof client.admin.config.chat.joinmessagesenabled.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigChatJoinmessagesenabledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.chat.joinmessagesenabled.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.chat.joinmessagesenabled.post>[0]
        options?: Parameters<typeof client.admin.config.chat.joinmessagesenabled.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.chat.joinmessagesenabled.post>[0]
            options?: Parameters<typeof client.admin.config.chat.joinmessagesenabled.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.chat.joinmessagesenabled.post(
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

export function getOptionsAdminConfigChatJoinmessagesenabledKey() {
  return ['admin', '/admin/config/chat/joinmessagesenabled', 'OPTIONS'] as const
}

export function useOptionsAdminConfigChatJoinmessagesenabled<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.joinmessagesenabled.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.joinmessagesenabled.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.chat.joinmessagesenabled.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigChatJoinmessagesenabledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.chat.joinmessagesenabled.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.chat.joinmessagesenabled.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<typeof client.admin.config.chat.joinmessagesenabled.options>[0]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.chat.joinmessagesenabled.options(
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigChatEstablishedusermodeKey() {
  return ['admin', '/admin/config/chat/establishedusermode', 'POST'] as const
}

export function usePostAdminConfigChatEstablishedusermode<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.establishedusermode.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.establishedusermode.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.chat.establishedusermode.post>[0]
      options?: Parameters<typeof client.admin.config.chat.establishedusermode.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigChatEstablishedusermodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.chat.establishedusermode.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.chat.establishedusermode.post>[0]
        options?: Parameters<typeof client.admin.config.chat.establishedusermode.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.chat.establishedusermode.post>[0]
            options?: Parameters<typeof client.admin.config.chat.establishedusermode.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.chat.establishedusermode.post(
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

export function getOptionsAdminConfigChatEstablishedusermodeKey() {
  return ['admin', '/admin/config/chat/establishedusermode', 'OPTIONS'] as const
}

export function useOptionsAdminConfigChatEstablishedusermode<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.establishedusermode.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.establishedusermode.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.chat.establishedusermode.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigChatEstablishedusermodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.chat.establishedusermode.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.chat.establishedusermode.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<typeof client.admin.config.chat.establishedusermode.options>[0]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.chat.establishedusermode.options(
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigChatForbiddenusernamesKey() {
  return ['admin', '/admin/config/chat/forbiddenusernames', 'POST'] as const
}

export function usePostAdminConfigChatForbiddenusernames<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.forbiddenusernames.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.forbiddenusernames.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.chat.forbiddenusernames.post>[0]
      options?: Parameters<typeof client.admin.config.chat.forbiddenusernames.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigChatForbiddenusernamesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.chat.forbiddenusernames.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.chat.forbiddenusernames.post>[0]
        options?: Parameters<typeof client.admin.config.chat.forbiddenusernames.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.chat.forbiddenusernames.post>[0]
            options?: Parameters<typeof client.admin.config.chat.forbiddenusernames.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.chat.forbiddenusernames.post(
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

export function getOptionsAdminConfigChatForbiddenusernamesKey() {
  return ['admin', '/admin/config/chat/forbiddenusernames', 'OPTIONS'] as const
}

export function useOptionsAdminConfigChatForbiddenusernames<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.forbiddenusernames.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.forbiddenusernames.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.chat.forbiddenusernames.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigChatForbiddenusernamesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.chat.forbiddenusernames.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.chat.forbiddenusernames.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<typeof client.admin.config.chat.forbiddenusernames.options>[0]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.chat.forbiddenusernames.options(
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigChatSuggestedusernamesKey() {
  return ['admin', '/admin/config/chat/suggestedusernames', 'POST'] as const
}

export function usePostAdminConfigChatSuggestedusernames<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.suggestedusernames.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.suggestedusernames.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.chat.suggestedusernames.post>[0]
      options?: Parameters<typeof client.admin.config.chat.suggestedusernames.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigChatSuggestedusernamesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.chat.suggestedusernames.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.chat.suggestedusernames.post>[0]
        options?: Parameters<typeof client.admin.config.chat.suggestedusernames.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.chat.suggestedusernames.post>[0]
            options?: Parameters<typeof client.admin.config.chat.suggestedusernames.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.chat.suggestedusernames.post(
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

export function getOptionsAdminConfigChatSuggestedusernamesKey() {
  return ['admin', '/admin/config/chat/suggestedusernames', 'OPTIONS'] as const
}

export function useOptionsAdminConfigChatSuggestedusernames<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.suggestedusernames.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.suggestedusernames.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.chat.suggestedusernames.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigChatSuggestedusernamesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.chat.suggestedusernames.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.chat.suggestedusernames.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<typeof client.admin.config.chat.suggestedusernames.options>[0]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.chat.suggestedusernames.options(
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigChatSpamprotectionenabledKey() {
  return ['admin', '/admin/config/chat/spamprotectionenabled', 'POST'] as const
}

export function usePostAdminConfigChatSpamprotectionenabled<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.spamprotectionenabled.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.spamprotectionenabled.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.chat.spamprotectionenabled.post>[0]
      options?: Parameters<typeof client.admin.config.chat.spamprotectionenabled.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigChatSpamprotectionenabledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.chat.spamprotectionenabled.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.chat.spamprotectionenabled.post>[0]
        options?: Parameters<typeof client.admin.config.chat.spamprotectionenabled.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.chat.spamprotectionenabled.post>[0]
            options?: Parameters<typeof client.admin.config.chat.spamprotectionenabled.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.chat.spamprotectionenabled.post(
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

export function getOptionsAdminConfigChatSpamprotectionenabledKey() {
  return ['admin', '/admin/config/chat/spamprotectionenabled', 'OPTIONS'] as const
}

export function useOptionsAdminConfigChatSpamprotectionenabled<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.spamprotectionenabled.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.spamprotectionenabled.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.chat.spamprotectionenabled.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigChatSpamprotectionenabledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.chat.spamprotectionenabled.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.chat.spamprotectionenabled.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<typeof client.admin.config.chat.spamprotectionenabled.options>[0]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.chat.spamprotectionenabled.options(
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigChatSlurfilterenabledKey() {
  return ['admin', '/admin/config/chat/slurfilterenabled', 'POST'] as const
}

export function usePostAdminConfigChatSlurfilterenabled<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.slurfilterenabled.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.slurfilterenabled.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.chat.slurfilterenabled.post>[0]
      options?: Parameters<typeof client.admin.config.chat.slurfilterenabled.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigChatSlurfilterenabledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.chat.slurfilterenabled.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.chat.slurfilterenabled.post>[0]
        options?: Parameters<typeof client.admin.config.chat.slurfilterenabled.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.chat.slurfilterenabled.post>[0]
            options?: Parameters<typeof client.admin.config.chat.slurfilterenabled.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.chat.slurfilterenabled.post(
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

export function getOptionsAdminConfigChatSlurfilterenabledKey() {
  return ['admin', '/admin/config/chat/slurfilterenabled', 'OPTIONS'] as const
}

export function useOptionsAdminConfigChatSlurfilterenabled<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.slurfilterenabled.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.slurfilterenabled.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.chat.slurfilterenabled.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigChatSlurfilterenabledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.chat.slurfilterenabled.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.chat.slurfilterenabled.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<typeof client.admin.config.chat.slurfilterenabled.options>[0]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.chat.slurfilterenabled.options(
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigChatRequireauthenticationKey() {
  return ['admin', '/admin/config/chat/requireauthentication', 'POST'] as const
}

export function usePostAdminConfigChatRequireauthentication<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.requireauthentication.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.requireauthentication.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.chat.requireauthentication.post>[0]
      options?: Parameters<typeof client.admin.config.chat.requireauthentication.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigChatRequireauthenticationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.chat.requireauthentication.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.chat.requireauthentication.post>[0]
        options?: Parameters<typeof client.admin.config.chat.requireauthentication.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.chat.requireauthentication.post>[0]
            options?: Parameters<typeof client.admin.config.chat.requireauthentication.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.chat.requireauthentication.post(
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

export function getOptionsAdminConfigChatRequireauthenticationKey() {
  return ['admin', '/admin/config/chat/requireauthentication', 'OPTIONS'] as const
}

export function useOptionsAdminConfigChatRequireauthentication<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.chat.requireauthentication.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.chat.requireauthentication.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.chat.requireauthentication.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigChatRequireauthenticationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.chat.requireauthentication.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.chat.requireauthentication.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<typeof client.admin.config.chat.requireauthentication.options>[0]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.chat.requireauthentication.options(
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigVideoCodecKey() {
  return ['admin', '/admin/config/video/codec', 'POST'] as const
}

export function usePostAdminConfigVideoCodec<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.video.codec.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.video.codec.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.video.codec.post>[0]
      options?: Parameters<typeof client.admin.config.video.codec.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigVideoCodecKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.video.codec.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.video.codec.post>[0]
        options?: Parameters<typeof client.admin.config.video.codec.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.video.codec.post>[0]
            options?: Parameters<typeof client.admin.config.video.codec.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.video.codec.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminConfigVideoCodecKey() {
  return ['admin', '/admin/config/video/codec', 'OPTIONS'] as const
}

export function useOptionsAdminConfigVideoCodec<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.video.codec.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.video.codec.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.video.codec.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigVideoCodecKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.video.codec.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.video.codec.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.config.video.codec.options>[0] } },
      ) => {
        const { data, error } = await client.admin.config.video.codec.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigVideoStreamlatencylevelKey() {
  return ['admin', '/admin/config/video/streamlatencylevel', 'POST'] as const
}

export function usePostAdminConfigVideoStreamlatencylevel<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.video.streamlatencylevel.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.video.streamlatencylevel.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.video.streamlatencylevel.post>[0]
      options?: Parameters<typeof client.admin.config.video.streamlatencylevel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigVideoStreamlatencylevelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.video.streamlatencylevel.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.video.streamlatencylevel.post>[0]
        options?: Parameters<typeof client.admin.config.video.streamlatencylevel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.video.streamlatencylevel.post>[0]
            options?: Parameters<typeof client.admin.config.video.streamlatencylevel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.video.streamlatencylevel.post(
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

export function getOptionsAdminConfigVideoStreamlatencylevelKey() {
  return ['admin', '/admin/config/video/streamlatencylevel', 'OPTIONS'] as const
}

export function useOptionsAdminConfigVideoStreamlatencylevel<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.video.streamlatencylevel.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.video.streamlatencylevel.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.video.streamlatencylevel.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigVideoStreamlatencylevelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.video.streamlatencylevel.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.video.streamlatencylevel.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<typeof client.admin.config.video.streamlatencylevel.options>[0]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.video.streamlatencylevel.options(
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigVideoStreamoutputvariantsKey() {
  return ['admin', '/admin/config/video/streamoutputvariants', 'POST'] as const
}

export function usePostAdminConfigVideoStreamoutputvariants<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.video.streamoutputvariants.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.video.streamoutputvariants.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.video.streamoutputvariants.post>[0]
      options?: Parameters<typeof client.admin.config.video.streamoutputvariants.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigVideoStreamoutputvariantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.video.streamoutputvariants.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.video.streamoutputvariants.post>[0]
        options?: Parameters<typeof client.admin.config.video.streamoutputvariants.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.video.streamoutputvariants.post>[0]
            options?: Parameters<typeof client.admin.config.video.streamoutputvariants.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.video.streamoutputvariants.post(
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

export function getOptionsAdminConfigVideoStreamoutputvariantsKey() {
  return ['admin', '/admin/config/video/streamoutputvariants', 'OPTIONS'] as const
}

export function useOptionsAdminConfigVideoStreamoutputvariants<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.video.streamoutputvariants.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.video.streamoutputvariants.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.video.streamoutputvariants.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigVideoStreamoutputvariantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.video.streamoutputvariants.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.video.streamoutputvariants.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<typeof client.admin.config.video.streamoutputvariants.options>[0]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.video.streamoutputvariants.options(
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigAppearanceKey() {
  return ['admin', '/admin/config/appearance', 'POST'] as const
}

export function usePostAdminConfigAppearance<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.appearance.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.appearance.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.appearance.post>[0]
      options?: Parameters<typeof client.admin.config.appearance.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigAppearanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.appearance.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.appearance.post>[0]
        options?: Parameters<typeof client.admin.config.appearance.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.appearance.post>[0]
            options?: Parameters<typeof client.admin.config.appearance.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.appearance.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminConfigAppearanceKey() {
  return ['admin', '/admin/config/appearance', 'OPTIONS'] as const
}

export function useOptionsAdminConfigAppearance<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.appearance.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.appearance.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.appearance.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigAppearanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.appearance.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.appearance.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.config.appearance.options>[0] } },
      ) => {
        const { data, error } = await client.admin.config.appearance.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigLogoKey() {
  return ['admin', '/admin/config/logo', 'POST'] as const
}

export function usePostAdminConfigLogo<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.logo.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.config.logo.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.logo.post>[0]
      options?: Parameters<typeof client.admin.config.logo.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigLogoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.config.logo.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.logo.post>[0]
        options?: Parameters<typeof client.admin.config.logo.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.logo.post>[0]
            options?: Parameters<typeof client.admin.config.logo.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.logo.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminConfigLogoKey() {
  return ['admin', '/admin/config/logo', 'OPTIONS'] as const
}

export function useOptionsAdminConfigLogo<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.logo.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.config.logo.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.logo.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigLogoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.logo.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.logo.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.config.logo.options>[0] } },
      ) => {
        const { data, error } = await client.admin.config.logo.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigFaviconKey() {
  return ['admin', '/admin/config/favicon', 'POST'] as const
}

export function usePostAdminConfigFavicon<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.favicon.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.config.favicon.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.favicon.post>[0]
      options?: Parameters<typeof client.admin.config.favicon.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigFaviconKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.favicon.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.favicon.post>[0]
        options?: Parameters<typeof client.admin.config.favicon.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.favicon.post>[0]
            options?: Parameters<typeof client.admin.config.favicon.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.favicon.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdminConfigFaviconKey() {
  return ['admin', '/admin/config/favicon', 'DELETE'] as const
}

export function useDeleteAdminConfigFavicon<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.favicon.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.favicon.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.admin.config.favicon.delete>[0]
      options?: Parameters<typeof client.admin.config.favicon.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminConfigFaviconKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.favicon.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.admin.config.favicon.delete>[0]
        options?: Parameters<typeof client.admin.config.favicon.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.admin.config.favicon.delete>[0]
            options?: Parameters<typeof client.admin.config.favicon.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.favicon.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminConfigFaviconKey() {
  return ['admin', '/admin/config/favicon', 'OPTIONS'] as const
}

export function useOptionsAdminConfigFavicon<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.favicon.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.favicon.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.favicon.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigFaviconKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.favicon.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.favicon.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.config.favicon.options>[0] } },
      ) => {
        const { data, error } = await client.admin.config.favicon.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigTagsKey() {
  return ['admin', '/admin/config/tags', 'POST'] as const
}

export function usePostAdminConfigTags<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.tags.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.config.tags.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.tags.post>[0]
      options?: Parameters<typeof client.admin.config.tags.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.config.tags.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.tags.post>[0]
        options?: Parameters<typeof client.admin.config.tags.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.tags.post>[0]
            options?: Parameters<typeof client.admin.config.tags.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminConfigTagsKey() {
  return ['admin', '/admin/config/tags', 'OPTIONS'] as const
}

export function useOptionsAdminConfigTags<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.tags.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.config.tags.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.tags.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.tags.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.tags.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.config.tags.options>[0] } },
      ) => {
        const { data, error } = await client.admin.config.tags.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigFfmpegpathKey() {
  return ['admin', '/admin/config/ffmpegpath', 'POST'] as const
}

export function usePostAdminConfigFfmpegpath<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.ffmpegpath.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.ffmpegpath.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.ffmpegpath.post>[0]
      options?: Parameters<typeof client.admin.config.ffmpegpath.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigFfmpegpathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.ffmpegpath.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.ffmpegpath.post>[0]
        options?: Parameters<typeof client.admin.config.ffmpegpath.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.ffmpegpath.post>[0]
            options?: Parameters<typeof client.admin.config.ffmpegpath.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.ffmpegpath.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminConfigFfmpegpathKey() {
  return ['admin', '/admin/config/ffmpegpath', 'OPTIONS'] as const
}

export function useOptionsAdminConfigFfmpegpath<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.ffmpegpath.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.ffmpegpath.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.ffmpegpath.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigFfmpegpathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.ffmpegpath.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.ffmpegpath.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.config.ffmpegpath.options>[0] } },
      ) => {
        const { data, error } = await client.admin.config.ffmpegpath.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigWebserverportKey() {
  return ['admin', '/admin/config/webserverport', 'POST'] as const
}

export function usePostAdminConfigWebserverport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.webserverport.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.webserverport.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.webserverport.post>[0]
      options?: Parameters<typeof client.admin.config.webserverport.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigWebserverportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.webserverport.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.webserverport.post>[0]
        options?: Parameters<typeof client.admin.config.webserverport.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.webserverport.post>[0]
            options?: Parameters<typeof client.admin.config.webserverport.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.webserverport.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminConfigWebserverportKey() {
  return ['admin', '/admin/config/webserverport', 'OPTIONS'] as const
}

export function useOptionsAdminConfigWebserverport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.webserverport.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.webserverport.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.webserverport.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigWebserverportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.webserverport.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.webserverport.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.config.webserverport.options>[0] } },
      ) => {
        const { data, error } = await client.admin.config.webserverport.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigWebserveripKey() {
  return ['admin', '/admin/config/webserverip', 'POST'] as const
}

export function usePostAdminConfigWebserverip<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.webserverip.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.webserverip.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.webserverip.post>[0]
      options?: Parameters<typeof client.admin.config.webserverip.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigWebserveripKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.webserverip.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.webserverip.post>[0]
        options?: Parameters<typeof client.admin.config.webserverip.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.webserverip.post>[0]
            options?: Parameters<typeof client.admin.config.webserverip.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.webserverip.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminConfigWebserveripKey() {
  return ['admin', '/admin/config/webserverip', 'OPTIONS'] as const
}

export function useOptionsAdminConfigWebserverip<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.webserverip.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.webserverip.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.webserverip.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigWebserveripKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.webserverip.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.webserverip.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.config.webserverip.options>[0] } },
      ) => {
        const { data, error } = await client.admin.config.webserverip.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigRtmpserverportKey() {
  return ['admin', '/admin/config/rtmpserverport', 'POST'] as const
}

export function usePostAdminConfigRtmpserverport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.rtmpserverport.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.rtmpserverport.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.rtmpserverport.post>[0]
      options?: Parameters<typeof client.admin.config.rtmpserverport.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigRtmpserverportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.rtmpserverport.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.rtmpserverport.post>[0]
        options?: Parameters<typeof client.admin.config.rtmpserverport.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.rtmpserverport.post>[0]
            options?: Parameters<typeof client.admin.config.rtmpserverport.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.rtmpserverport.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminConfigRtmpserverportKey() {
  return ['admin', '/admin/config/rtmpserverport', 'OPTIONS'] as const
}

export function useOptionsAdminConfigRtmpserverport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.rtmpserverport.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.rtmpserverport.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.rtmpserverport.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigRtmpserverportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.rtmpserverport.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.rtmpserverport.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.config.rtmpserverport.options>[0] } },
      ) => {
        const { data, error } = await client.admin.config.rtmpserverport.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigRtmpserverbindaddressKey() {
  return ['admin', '/admin/config/rtmpserverbindaddress', 'POST'] as const
}

export function usePostAdminConfigRtmpserverbindaddress<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.rtmpserverbindaddress.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.rtmpserverbindaddress.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.rtmpserverbindaddress.post>[0]
      options?: Parameters<typeof client.admin.config.rtmpserverbindaddress.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigRtmpserverbindaddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.rtmpserverbindaddress.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.rtmpserverbindaddress.post>[0]
        options?: Parameters<typeof client.admin.config.rtmpserverbindaddress.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.rtmpserverbindaddress.post>[0]
            options?: Parameters<typeof client.admin.config.rtmpserverbindaddress.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.rtmpserverbindaddress.post(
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

export function getOptionsAdminConfigRtmpserverbindaddressKey() {
  return ['admin', '/admin/config/rtmpserverbindaddress', 'OPTIONS'] as const
}

export function useOptionsAdminConfigRtmpserverbindaddress<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.rtmpserverbindaddress.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.rtmpserverbindaddress.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.rtmpserverbindaddress.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigRtmpserverbindaddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.rtmpserverbindaddress.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.rtmpserverbindaddress.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: { options?: Parameters<typeof client.admin.config.rtmpserverbindaddress.options>[0] }
        },
      ) => {
        const { data, error } = await client.admin.config.rtmpserverbindaddress.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigSockethostoverrideKey() {
  return ['admin', '/admin/config/sockethostoverride', 'POST'] as const
}

export function usePostAdminConfigSockethostoverride<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.sockethostoverride.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.sockethostoverride.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.sockethostoverride.post>[0]
      options?: Parameters<typeof client.admin.config.sockethostoverride.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigSockethostoverrideKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.sockethostoverride.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.sockethostoverride.post>[0]
        options?: Parameters<typeof client.admin.config.sockethostoverride.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.sockethostoverride.post>[0]
            options?: Parameters<typeof client.admin.config.sockethostoverride.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.sockethostoverride.post(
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

export function getOptionsAdminConfigSockethostoverrideKey() {
  return ['admin', '/admin/config/sockethostoverride', 'OPTIONS'] as const
}

export function useOptionsAdminConfigSockethostoverride<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.sockethostoverride.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.sockethostoverride.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.sockethostoverride.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigSockethostoverrideKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.sockethostoverride.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.sockethostoverride.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: { options?: Parameters<typeof client.admin.config.sockethostoverride.options>[0] }
        },
      ) => {
        const { data, error } = await client.admin.config.sockethostoverride.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigVideoservingendpointKey() {
  return ['admin', '/admin/config/videoservingendpoint', 'POST'] as const
}

export function usePostAdminConfigVideoservingendpoint<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.videoservingendpoint.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.videoservingendpoint.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.videoservingendpoint.post>[0]
      options?: Parameters<typeof client.admin.config.videoservingendpoint.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigVideoservingendpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.videoservingendpoint.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.videoservingendpoint.post>[0]
        options?: Parameters<typeof client.admin.config.videoservingendpoint.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.videoservingendpoint.post>[0]
            options?: Parameters<typeof client.admin.config.videoservingendpoint.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.videoservingendpoint.post(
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

export function getOptionsAdminConfigVideoservingendpointKey() {
  return ['admin', '/admin/config/videoservingendpoint', 'OPTIONS'] as const
}

export function useOptionsAdminConfigVideoservingendpoint<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.videoservingendpoint.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.videoservingendpoint.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.videoservingendpoint.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigVideoservingendpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.videoservingendpoint.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.videoservingendpoint.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: { options?: Parameters<typeof client.admin.config.videoservingendpoint.options>[0] }
        },
      ) => {
        const { data, error } = await client.admin.config.videoservingendpoint.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigNsfwKey() {
  return ['admin', '/admin/config/nsfw', 'POST'] as const
}

export function usePostAdminConfigNsfw<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.nsfw.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.config.nsfw.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.nsfw.post>[0]
      options?: Parameters<typeof client.admin.config.nsfw.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigNsfwKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.config.nsfw.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.nsfw.post>[0]
        options?: Parameters<typeof client.admin.config.nsfw.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.nsfw.post>[0]
            options?: Parameters<typeof client.admin.config.nsfw.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.nsfw.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminConfigNsfwKey() {
  return ['admin', '/admin/config/nsfw', 'OPTIONS'] as const
}

export function useOptionsAdminConfigNsfw<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.nsfw.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.config.nsfw.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.nsfw.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigNsfwKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.nsfw.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.nsfw.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.config.nsfw.options>[0] } },
      ) => {
        const { data, error } = await client.admin.config.nsfw.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigAutoplayKey() {
  return ['admin', '/admin/config/autoplay', 'POST'] as const
}

export function usePostAdminConfigAutoplay<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.autoplay.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.config.autoplay.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.autoplay.post>[0]
      options?: Parameters<typeof client.admin.config.autoplay.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigAutoplayKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.autoplay.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.autoplay.post>[0]
        options?: Parameters<typeof client.admin.config.autoplay.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.autoplay.post>[0]
            options?: Parameters<typeof client.admin.config.autoplay.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.autoplay.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminConfigAutoplayKey() {
  return ['admin', '/admin/config/autoplay', 'OPTIONS'] as const
}

export function useOptionsAdminConfigAutoplay<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.autoplay.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.autoplay.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.autoplay.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigAutoplayKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.autoplay.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.autoplay.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.config.autoplay.options>[0] } },
      ) => {
        const { data, error } = await client.admin.config.autoplay.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigDirectoryenabledKey() {
  return ['admin', '/admin/config/directoryenabled', 'POST'] as const
}

export function usePostAdminConfigDirectoryenabled<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.directoryenabled.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.directoryenabled.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.directoryenabled.post>[0]
      options?: Parameters<typeof client.admin.config.directoryenabled.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigDirectoryenabledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.directoryenabled.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.directoryenabled.post>[0]
        options?: Parameters<typeof client.admin.config.directoryenabled.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.directoryenabled.post>[0]
            options?: Parameters<typeof client.admin.config.directoryenabled.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.directoryenabled.post(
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

export function getOptionsAdminConfigDirectoryenabledKey() {
  return ['admin', '/admin/config/directoryenabled', 'OPTIONS'] as const
}

export function useOptionsAdminConfigDirectoryenabled<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.directoryenabled.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.directoryenabled.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.directoryenabled.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigDirectoryenabledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.directoryenabled.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.directoryenabled.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: { options?: Parameters<typeof client.admin.config.directoryenabled.options>[0] }
        },
      ) => {
        const { data, error } = await client.admin.config.directoryenabled.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigSocialhandlesKey() {
  return ['admin', '/admin/config/socialhandles', 'POST'] as const
}

export function usePostAdminConfigSocialhandles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.socialhandles.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.socialhandles.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.socialhandles.post>[0]
      options?: Parameters<typeof client.admin.config.socialhandles.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigSocialhandlesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.socialhandles.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.socialhandles.post>[0]
        options?: Parameters<typeof client.admin.config.socialhandles.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.socialhandles.post>[0]
            options?: Parameters<typeof client.admin.config.socialhandles.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.socialhandles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminConfigSocialhandlesKey() {
  return ['admin', '/admin/config/socialhandles', 'OPTIONS'] as const
}

export function useOptionsAdminConfigSocialhandles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.socialhandles.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.socialhandles.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.socialhandles.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigSocialhandlesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.socialhandles.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.socialhandles.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.config.socialhandles.options>[0] } },
      ) => {
        const { data, error } = await client.admin.config.socialhandles.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigS3Key() {
  return ['admin', '/admin/config/s3', 'POST'] as const
}

export function usePostAdminConfigS3<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.s3.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.config.s3.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.s3.post>[0]
      options?: Parameters<typeof client.admin.config.s3.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigS3Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.config.s3.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.s3.post>[0]
        options?: Parameters<typeof client.admin.config.s3.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.s3.post>[0]
            options?: Parameters<typeof client.admin.config.s3.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.s3.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminConfigS3Key() {
  return ['admin', '/admin/config/s3', 'OPTIONS'] as const
}

export function useOptionsAdminConfigS3<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.s3.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.config.s3.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.s3.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigS3Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.config.s3.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.s3.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.config.s3.options>[0] } },
      ) => {
        const { data, error } = await client.admin.config.s3.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigServerurlKey() {
  return ['admin', '/admin/config/serverurl', 'POST'] as const
}

export function usePostAdminConfigServerurl<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.serverurl.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.serverurl.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.serverurl.post>[0]
      options?: Parameters<typeof client.admin.config.serverurl.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigServerurlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.serverurl.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.serverurl.post>[0]
        options?: Parameters<typeof client.admin.config.serverurl.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.serverurl.post>[0]
            options?: Parameters<typeof client.admin.config.serverurl.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.serverurl.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminConfigServerurlKey() {
  return ['admin', '/admin/config/serverurl', 'OPTIONS'] as const
}

export function useOptionsAdminConfigServerurl<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.serverurl.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.serverurl.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.serverurl.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigServerurlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.serverurl.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.serverurl.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.config.serverurl.options>[0] } },
      ) => {
        const { data, error } = await client.admin.config.serverurl.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigExternalactionsKey() {
  return ['admin', '/admin/config/externalactions', 'POST'] as const
}

export function usePostAdminConfigExternalactions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.externalactions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.externalactions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.externalactions.post>[0]
      options?: Parameters<typeof client.admin.config.externalactions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigExternalactionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.externalactions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.externalactions.post>[0]
        options?: Parameters<typeof client.admin.config.externalactions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.externalactions.post>[0]
            options?: Parameters<typeof client.admin.config.externalactions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.externalactions.post(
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

export function getOptionsAdminConfigExternalactionsKey() {
  return ['admin', '/admin/config/externalactions', 'OPTIONS'] as const
}

export function useOptionsAdminConfigExternalactions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.externalactions.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.externalactions.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.externalactions.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigExternalactionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.externalactions.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.externalactions.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.config.externalactions.options>[0] } },
      ) => {
        const { data, error } = await client.admin.config.externalactions.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigCustomstylesKey() {
  return ['admin', '/admin/config/customstyles', 'POST'] as const
}

export function usePostAdminConfigCustomstyles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.customstyles.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.customstyles.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.customstyles.post>[0]
      options?: Parameters<typeof client.admin.config.customstyles.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigCustomstylesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.customstyles.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.customstyles.post>[0]
        options?: Parameters<typeof client.admin.config.customstyles.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.customstyles.post>[0]
            options?: Parameters<typeof client.admin.config.customstyles.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.customstyles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminConfigCustomstylesKey() {
  return ['admin', '/admin/config/customstyles', 'OPTIONS'] as const
}

export function useOptionsAdminConfigCustomstyles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.customstyles.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.customstyles.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.customstyles.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigCustomstylesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.customstyles.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.customstyles.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.config.customstyles.options>[0] } },
      ) => {
        const { data, error } = await client.admin.config.customstyles.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigCustomjavascriptKey() {
  return ['admin', '/admin/config/customjavascript', 'POST'] as const
}

export function usePostAdminConfigCustomjavascript<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.customjavascript.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.customjavascript.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.customjavascript.post>[0]
      options?: Parameters<typeof client.admin.config.customjavascript.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigCustomjavascriptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.customjavascript.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.customjavascript.post>[0]
        options?: Parameters<typeof client.admin.config.customjavascript.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.customjavascript.post>[0]
            options?: Parameters<typeof client.admin.config.customjavascript.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.customjavascript.post(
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

export function getOptionsAdminConfigCustomjavascriptKey() {
  return ['admin', '/admin/config/customjavascript', 'OPTIONS'] as const
}

export function useOptionsAdminConfigCustomjavascript<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.customjavascript.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.customjavascript.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.customjavascript.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigCustomjavascriptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.customjavascript.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.customjavascript.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: { options?: Parameters<typeof client.admin.config.customjavascript.options>[0] }
        },
      ) => {
        const { data, error } = await client.admin.config.customjavascript.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigHideviewercountKey() {
  return ['admin', '/admin/config/hideviewercount', 'POST'] as const
}

export function usePostAdminConfigHideviewercount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.hideviewercount.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.hideviewercount.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.hideviewercount.post>[0]
      options?: Parameters<typeof client.admin.config.hideviewercount.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigHideviewercountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.hideviewercount.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.hideviewercount.post>[0]
        options?: Parameters<typeof client.admin.config.hideviewercount.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.hideviewercount.post>[0]
            options?: Parameters<typeof client.admin.config.hideviewercount.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.hideviewercount.post(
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

export function getOptionsAdminConfigHideviewercountKey() {
  return ['admin', '/admin/config/hideviewercount', 'OPTIONS'] as const
}

export function useOptionsAdminConfigHideviewercount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.hideviewercount.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.hideviewercount.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.hideviewercount.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigHideviewercountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.hideviewercount.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.hideviewercount.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.config.hideviewercount.options>[0] } },
      ) => {
        const { data, error } = await client.admin.config.hideviewercount.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigDisablesearchindexingKey() {
  return ['admin', '/admin/config/disablesearchindexing', 'POST'] as const
}

export function usePostAdminConfigDisablesearchindexing<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.disablesearchindexing.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.disablesearchindexing.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.disablesearchindexing.post>[0]
      options?: Parameters<typeof client.admin.config.disablesearchindexing.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigDisablesearchindexingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.disablesearchindexing.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.disablesearchindexing.post>[0]
        options?: Parameters<typeof client.admin.config.disablesearchindexing.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.disablesearchindexing.post>[0]
            options?: Parameters<typeof client.admin.config.disablesearchindexing.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.disablesearchindexing.post(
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

export function getOptionsAdminConfigDisablesearchindexingKey() {
  return ['admin', '/admin/config/disablesearchindexing', 'OPTIONS'] as const
}

export function useOptionsAdminConfigDisablesearchindexing<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.disablesearchindexing.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.disablesearchindexing.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.disablesearchindexing.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigDisablesearchindexingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.disablesearchindexing.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.disablesearchindexing.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: { options?: Parameters<typeof client.admin.config.disablesearchindexing.options>[0] }
        },
      ) => {
        const { data, error } = await client.admin.config.disablesearchindexing.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigFederationEnableKey() {
  return ['admin', '/admin/config/federation/enable', 'POST'] as const
}

export function usePostAdminConfigFederationEnable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.enable.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.enable.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.federation.enable.post>[0]
      options?: Parameters<typeof client.admin.config.federation.enable.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigFederationEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.federation.enable.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.federation.enable.post>[0]
        options?: Parameters<typeof client.admin.config.federation.enable.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.federation.enable.post>[0]
            options?: Parameters<typeof client.admin.config.federation.enable.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.federation.enable.post(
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

export function getOptionsAdminConfigFederationEnableKey() {
  return ['admin', '/admin/config/federation/enable', 'OPTIONS'] as const
}

export function useOptionsAdminConfigFederationEnable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.enable.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.enable.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.federation.enable.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigFederationEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.federation.enable.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.federation.enable.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: { options?: Parameters<typeof client.admin.config.federation.enable.options>[0] }
        },
      ) => {
        const { data, error } = await client.admin.config.federation.enable.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigFederationPrivateKey() {
  return ['admin', '/admin/config/federation/private', 'POST'] as const
}

export function usePostAdminConfigFederationPrivate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.private.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.private.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.federation.private.post>[0]
      options?: Parameters<typeof client.admin.config.federation.private.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigFederationPrivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.federation.private.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.federation.private.post>[0]
        options?: Parameters<typeof client.admin.config.federation.private.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.federation.private.post>[0]
            options?: Parameters<typeof client.admin.config.federation.private.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.federation.private.post(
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

export function getOptionsAdminConfigFederationPrivateKey() {
  return ['admin', '/admin/config/federation/private', 'OPTIONS'] as const
}

export function useOptionsAdminConfigFederationPrivate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.private.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.private.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.federation.private.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigFederationPrivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.federation.private.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.federation.private.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: { options?: Parameters<typeof client.admin.config.federation.private.options>[0] }
        },
      ) => {
        const { data, error } = await client.admin.config.federation.private.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigFederationShowengagementKey() {
  return ['admin', '/admin/config/federation/showengagement', 'POST'] as const
}

export function usePostAdminConfigFederationShowengagement<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.showengagement.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.showengagement.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.federation.showengagement.post>[0]
      options?: Parameters<typeof client.admin.config.federation.showengagement.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigFederationShowengagementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.federation.showengagement.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.federation.showengagement.post>[0]
        options?: Parameters<typeof client.admin.config.federation.showengagement.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.federation.showengagement.post>[0]
            options?: Parameters<typeof client.admin.config.federation.showengagement.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.federation.showengagement.post(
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

export function getOptionsAdminConfigFederationShowengagementKey() {
  return ['admin', '/admin/config/federation/showengagement', 'OPTIONS'] as const
}

export function useOptionsAdminConfigFederationShowengagement<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.showengagement.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.showengagement.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.federation.showengagement.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigFederationShowengagementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.federation.showengagement.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.federation.showengagement.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<typeof client.admin.config.federation.showengagement.options>[0]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.federation.showengagement.options(
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigFederationEnablequotesKey() {
  return ['admin', '/admin/config/federation/enablequotes', 'POST'] as const
}

export function usePostAdminConfigFederationEnablequotes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.enablequotes.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.enablequotes.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.federation.enablequotes.post>[0]
      options?: Parameters<typeof client.admin.config.federation.enablequotes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigFederationEnablequotesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.federation.enablequotes.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.federation.enablequotes.post>[0]
        options?: Parameters<typeof client.admin.config.federation.enablequotes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.federation.enablequotes.post>[0]
            options?: Parameters<typeof client.admin.config.federation.enablequotes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.federation.enablequotes.post(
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

export function getOptionsAdminConfigFederationEnablequotesKey() {
  return ['admin', '/admin/config/federation/enablequotes', 'OPTIONS'] as const
}

export function useOptionsAdminConfigFederationEnablequotes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.enablequotes.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.enablequotes.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.federation.enablequotes.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigFederationEnablequotesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.federation.enablequotes.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.federation.enablequotes.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<typeof client.admin.config.federation.enablequotes.options>[0]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.federation.enablequotes.options(
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigFederationHidefollowersKey() {
  return ['admin', '/admin/config/federation/hidefollowers', 'POST'] as const
}

export function usePostAdminConfigFederationHidefollowers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.hidefollowers.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.hidefollowers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.federation.hidefollowers.post>[0]
      options?: Parameters<typeof client.admin.config.federation.hidefollowers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigFederationHidefollowersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.federation.hidefollowers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.federation.hidefollowers.post>[0]
        options?: Parameters<typeof client.admin.config.federation.hidefollowers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.federation.hidefollowers.post>[0]
            options?: Parameters<typeof client.admin.config.federation.hidefollowers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.federation.hidefollowers.post(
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

export function getOptionsAdminConfigFederationHidefollowersKey() {
  return ['admin', '/admin/config/federation/hidefollowers', 'OPTIONS'] as const
}

export function useOptionsAdminConfigFederationHidefollowers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.hidefollowers.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.hidefollowers.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.federation.hidefollowers.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigFederationHidefollowersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.federation.hidefollowers.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.federation.hidefollowers.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<typeof client.admin.config.federation.hidefollowers.options>[0]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.federation.hidefollowers.options(
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigFederationUsernameKey() {
  return ['admin', '/admin/config/federation/username', 'POST'] as const
}

export function usePostAdminConfigFederationUsername<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.username.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.username.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.federation.username.post>[0]
      options?: Parameters<typeof client.admin.config.federation.username.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigFederationUsernameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.federation.username.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.federation.username.post>[0]
        options?: Parameters<typeof client.admin.config.federation.username.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.federation.username.post>[0]
            options?: Parameters<typeof client.admin.config.federation.username.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.federation.username.post(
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

export function getOptionsAdminConfigFederationUsernameKey() {
  return ['admin', '/admin/config/federation/username', 'OPTIONS'] as const
}

export function useOptionsAdminConfigFederationUsername<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.username.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.username.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.federation.username.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigFederationUsernameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.federation.username.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.federation.username.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: { options?: Parameters<typeof client.admin.config.federation.username.options>[0] }
        },
      ) => {
        const { data, error } = await client.admin.config.federation.username.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigFederationLivemessageKey() {
  return ['admin', '/admin/config/federation/livemessage', 'POST'] as const
}

export function usePostAdminConfigFederationLivemessage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.livemessage.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.livemessage.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.federation.livemessage.post>[0]
      options?: Parameters<typeof client.admin.config.federation.livemessage.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigFederationLivemessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.federation.livemessage.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.federation.livemessage.post>[0]
        options?: Parameters<typeof client.admin.config.federation.livemessage.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.federation.livemessage.post>[0]
            options?: Parameters<typeof client.admin.config.federation.livemessage.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.federation.livemessage.post(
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

export function getOptionsAdminConfigFederationLivemessageKey() {
  return ['admin', '/admin/config/federation/livemessage', 'OPTIONS'] as const
}

export function useOptionsAdminConfigFederationLivemessage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.livemessage.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.livemessage.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.federation.livemessage.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigFederationLivemessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.federation.livemessage.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.federation.livemessage.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<typeof client.admin.config.federation.livemessage.options>[0]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.federation.livemessage.options(
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigFederationBlockdomainsKey() {
  return ['admin', '/admin/config/federation/blockdomains', 'POST'] as const
}

export function usePostAdminConfigFederationBlockdomains<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.blockdomains.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.blockdomains.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.federation.blockdomains.post>[0]
      options?: Parameters<typeof client.admin.config.federation.blockdomains.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigFederationBlockdomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.federation.blockdomains.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.federation.blockdomains.post>[0]
        options?: Parameters<typeof client.admin.config.federation.blockdomains.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.federation.blockdomains.post>[0]
            options?: Parameters<typeof client.admin.config.federation.blockdomains.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.federation.blockdomains.post(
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

export function getOptionsAdminConfigFederationBlockdomainsKey() {
  return ['admin', '/admin/config/federation/blockdomains', 'OPTIONS'] as const
}

export function useOptionsAdminConfigFederationBlockdomains<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.federation.blockdomains.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.federation.blockdomains.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.federation.blockdomains.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigFederationBlockdomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.federation.blockdomains.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.federation.blockdomains.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<typeof client.admin.config.federation.blockdomains.options>[0]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.federation.blockdomains.options(
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFederationServersKey() {
  return ['federation', '/federation/servers'] as const
}

export function useGetFederationServers<
  TError = Exclude<Awaited<ReturnType<typeof client.federation.servers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.federation.servers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.federation.servers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFederationServersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.federation.servers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.federation.servers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFederationServers<
  TError = Exclude<Awaited<ReturnType<typeof client.federation.servers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.federation.servers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.federation.servers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFederationServersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.federation.servers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.federation.servers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdminFederationServersKey() {
  return ['admin', '/admin/federation/servers'] as const
}

export function useGetAdminFederationServers<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.federation.servers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.federation.servers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.federation.servers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminFederationServersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.admin.federation.servers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.federation.servers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminFederationServers<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.federation.servers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.federation.servers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.federation.servers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminFederationServersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.admin.federation.servers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.federation.servers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminFederationServersKey() {
  return ['admin', '/admin/federation/servers', 'POST'] as const
}

export function usePostAdminFederationServers<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.federation.servers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.federation.servers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.federation.servers.post>[0]
      options?: Parameters<typeof client.admin.federation.servers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminFederationServersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.federation.servers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.federation.servers.post>[0]
        options?: Parameters<typeof client.admin.federation.servers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.federation.servers.post>[0]
            options?: Parameters<typeof client.admin.federation.servers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.federation.servers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminFederationServersKey() {
  return ['admin', '/admin/federation/servers', 'OPTIONS'] as const
}

export function useOptionsAdminFederationServers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.federation.servers.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.federation.servers.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.federation.servers.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminFederationServersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.federation.servers.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.federation.servers.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.federation.servers.options>[0] } },
      ) => {
        const { data, error } = await client.admin.federation.servers.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdminFederationServersIdKey() {
  return ['admin', '/admin/federation/servers/{id}', 'DELETE'] as const
}

export function useDeleteAdminFederationServersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.federation.servers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.federation.servers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.federation.servers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.federation.servers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.admin.federation.servers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminFederationServersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.federation.servers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.federation.servers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.admin.federation.servers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.admin.federation.servers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.admin.federation.servers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.federation
          .servers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminFederationServersIdKey() {
  return ['admin', '/admin/federation/servers/{id}', 'OPTIONS'] as const
}

export function useOptionsAdminFederationServersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.federation.servers>['options']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.federation.servers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.federation.servers>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.admin.federation.servers>['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminFederationServersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.federation.servers>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.admin.federation.servers>['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<ReturnType<typeof client.admin.federation.servers>['options']>[0]
          }
        },
      ) => {
        const { data, error } = await client.admin.federation.servers(params).options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAdminFederationServersIdReorderKey() {
  return ['admin', '/admin/federation/servers/{id}/reorder', 'PUT'] as const
}

export function usePutAdminFederationServersIdReorder<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.federation.servers>['reorder']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.federation.servers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.federation.servers>['reorder']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.federation.servers>['reorder']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.admin.federation.servers>['reorder']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminFederationServersIdReorderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.federation.servers>['reorder']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.federation.servers>['reorder']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.admin.federation.servers>['reorder']['put']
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
              ReturnType<typeof client.admin.federation.servers>['reorder']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.federation.servers>['reorder']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.federation
          .servers(params)
          .reorder.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminFederationServersIdReorderKey() {
  return ['admin', '/admin/federation/servers/{id}/reorder', 'OPTIONS'] as const
}

export function useOptionsAdminFederationServersIdReorder<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.federation.servers>['reorder']['options']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.federation.servers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.federation.servers>['reorder']['options']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        options?: Parameters<
          ReturnType<typeof client.admin.federation.servers>['reorder']['options']
        >[0]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminFederationServersIdReorderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.admin.federation.servers>['reorder']['options']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        options?: Parameters<
          ReturnType<typeof client.admin.federation.servers>['reorder']['options']
        >[0]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<
              ReturnType<typeof client.admin.federation.servers>['reorder']['options']
            >[0]
          }
        },
      ) => {
        const { data, error } = await client.admin.federation
          .servers(params)
          .reorder.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminFederationFeatureRequestsKey() {
  return ['admin', '/admin/federation/feature-requests'] as const
}

export function useGetAdminFederationFeatureRequests<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin.federation)['feature-requests']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.admin.federation)['feature-requests']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.admin.federation)['feature-requests']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminFederationFeatureRequestsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.admin.federation)['feature-requests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.federation['feature-requests'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminFederationFeatureRequests<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin.federation)['feature-requests']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.admin.federation)['feature-requests']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.admin.federation)['feature-requests']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminFederationFeatureRequestsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.admin.federation)['feature-requests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.federation['feature-requests'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminConfigNotificationsDiscordKey() {
  return ['admin', '/admin/config/notifications/discord', 'POST'] as const
}

export function usePostAdminConfigNotificationsDiscord<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.notifications.discord.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.notifications.discord.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.notifications.discord.post>[0]
      options?: Parameters<typeof client.admin.config.notifications.discord.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigNotificationsDiscordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.notifications.discord.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.notifications.discord.post>[0]
        options?: Parameters<typeof client.admin.config.notifications.discord.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.notifications.discord.post>[0]
            options?: Parameters<typeof client.admin.config.notifications.discord.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.notifications.discord.post(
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

export function getOptionsAdminConfigNotificationsDiscordKey() {
  return ['admin', '/admin/config/notifications/discord', 'OPTIONS'] as const
}

export function useOptionsAdminConfigNotificationsDiscord<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.notifications.discord.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.notifications.discord.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.notifications.discord.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigNotificationsDiscordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.notifications.discord.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.notifications.discord.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: { options?: Parameters<typeof client.admin.config.notifications.discord.options>[0] }
        },
      ) => {
        const { data, error } = await client.admin.config.notifications.discord.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConfigNotificationsBrowserKey() {
  return ['admin', '/admin/config/notifications/browser', 'POST'] as const
}

export function usePostAdminConfigNotificationsBrowser<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.notifications.browser.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.notifications.browser.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.config.notifications.browser.post>[0]
      options?: Parameters<typeof client.admin.config.notifications.browser.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConfigNotificationsBrowserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.notifications.browser.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.config.notifications.browser.post>[0]
        options?: Parameters<typeof client.admin.config.notifications.browser.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.config.notifications.browser.post>[0]
            options?: Parameters<typeof client.admin.config.notifications.browser.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.config.notifications.browser.post(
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

export function getOptionsAdminConfigNotificationsBrowserKey() {
  return ['admin', '/admin/config/notifications/browser', 'OPTIONS'] as const
}

export function useOptionsAdminConfigNotificationsBrowser<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.config.notifications.browser.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.notifications.browser.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.config.notifications.browser.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminConfigNotificationsBrowserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.config.notifications.browser.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.config.notifications.browser.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: { options?: Parameters<typeof client.admin.config.notifications.browser.options>[0] }
        },
      ) => {
        const { data, error } = await client.admin.config.notifications.browser.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminWebhooksKey() {
  return ['admin', '/admin/webhooks'] as const
}

export function useGetAdminWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminWebhooksKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.admin.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminWebhooksKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.admin.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsAdminWebhooksKey() {
  return ['admin', '/admin/webhooks', 'OPTIONS'] as const
}

export function useOptionsAdminWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.webhooks.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.webhooks.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.webhooks.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.webhooks.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.webhooks.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.webhooks.options>[0] } },
      ) => {
        const { data, error } = await client.admin.webhooks.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminWebhooksDeleteKey() {
  return ['admin', '/admin/webhooks/delete', 'POST'] as const
}

export function usePostAdminWebhooksDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.webhooks.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.webhooks.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.webhooks.delete.post>[0]
      options?: Parameters<typeof client.admin.webhooks.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminWebhooksDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.webhooks.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.webhooks.delete.post>[0]
        options?: Parameters<typeof client.admin.webhooks.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.webhooks.delete.post>[0]
            options?: Parameters<typeof client.admin.webhooks.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.webhooks.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminWebhooksDeleteKey() {
  return ['admin', '/admin/webhooks/delete', 'OPTIONS'] as const
}

export function useOptionsAdminWebhooksDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.webhooks.delete.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.webhooks.delete.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.webhooks.delete.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminWebhooksDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.webhooks.delete.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.webhooks.delete.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.webhooks.delete.options>[0] } },
      ) => {
        const { data, error } = await client.admin.webhooks.delete.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminWebhooksCreateKey() {
  return ['admin', '/admin/webhooks/create', 'POST'] as const
}

export function usePostAdminWebhooksCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.webhooks.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.webhooks.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.webhooks.create.post>[0]
      options?: Parameters<typeof client.admin.webhooks.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminWebhooksCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.webhooks.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.webhooks.create.post>[0]
        options?: Parameters<typeof client.admin.webhooks.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.webhooks.create.post>[0]
            options?: Parameters<typeof client.admin.webhooks.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.webhooks.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminWebhooksCreateKey() {
  return ['admin', '/admin/webhooks/create', 'OPTIONS'] as const
}

export function useOptionsAdminWebhooksCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.webhooks.create.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.webhooks.create.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.webhooks.create.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminWebhooksCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.webhooks.create.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.webhooks.create.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.webhooks.create.options>[0] } },
      ) => {
        const { data, error } = await client.admin.webhooks.create.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminAccesstokensKey() {
  return ['admin', '/admin/accesstokens'] as const
}

export function useGetAdminAccesstokens<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.accesstokens.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.accesstokens.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.accesstokens.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminAccesstokensKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.admin.accesstokens.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.accesstokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminAccesstokens<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.accesstokens.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.accesstokens.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.accesstokens.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminAccesstokensKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.admin.accesstokens.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.accesstokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsAdminAccesstokensKey() {
  return ['admin', '/admin/accesstokens', 'OPTIONS'] as const
}

export function useOptionsAdminAccesstokens<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.accesstokens.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.accesstokens.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.accesstokens.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminAccesstokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.accesstokens.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.accesstokens.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.accesstokens.options>[0] } },
      ) => {
        const { data, error } = await client.admin.accesstokens.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminAccesstokensDeleteKey() {
  return ['admin', '/admin/accesstokens/delete', 'POST'] as const
}

export function usePostAdminAccesstokensDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.accesstokens.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.accesstokens.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.accesstokens.delete.post>[0]
      options?: Parameters<typeof client.admin.accesstokens.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminAccesstokensDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.accesstokens.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.accesstokens.delete.post>[0]
        options?: Parameters<typeof client.admin.accesstokens.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.accesstokens.delete.post>[0]
            options?: Parameters<typeof client.admin.accesstokens.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.accesstokens.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminAccesstokensDeleteKey() {
  return ['admin', '/admin/accesstokens/delete', 'OPTIONS'] as const
}

export function useOptionsAdminAccesstokensDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.accesstokens.delete.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.accesstokens.delete.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.accesstokens.delete.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminAccesstokensDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.accesstokens.delete.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.accesstokens.delete.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.accesstokens.delete.options>[0] } },
      ) => {
        const { data, error } = await client.admin.accesstokens.delete.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminAccesstokensCreateKey() {
  return ['admin', '/admin/accesstokens/create', 'POST'] as const
}

export function usePostAdminAccesstokensCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.accesstokens.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.accesstokens.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.accesstokens.create.post>[0]
      options?: Parameters<typeof client.admin.accesstokens.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminAccesstokensCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.accesstokens.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.accesstokens.create.post>[0]
        options?: Parameters<typeof client.admin.accesstokens.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.accesstokens.create.post>[0]
            options?: Parameters<typeof client.admin.accesstokens.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.accesstokens.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminAccesstokensCreateKey() {
  return ['admin', '/admin/accesstokens/create', 'OPTIONS'] as const
}

export function useOptionsAdminAccesstokensCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.accesstokens.create.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.accesstokens.create.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.accesstokens.create.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminAccesstokensCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.accesstokens.create.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.accesstokens.create.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.accesstokens.create.options>[0] } },
      ) => {
        const { data, error } = await client.admin.accesstokens.create.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminYpResetKey() {
  return ['admin', '/admin/yp/reset', 'POST'] as const
}

export function usePostAdminYpReset<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.yp.reset.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.yp.reset.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.admin.yp.reset.post>[0]
      options?: Parameters<typeof client.admin.yp.reset.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminYpResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.yp.reset.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.admin.yp.reset.post>[0]
        options?: Parameters<typeof client.admin.yp.reset.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.admin.yp.reset.post>[0]
            options?: Parameters<typeof client.admin.yp.reset.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.yp.reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminYpResetKey() {
  return ['admin', '/admin/yp/reset', 'OPTIONS'] as const
}

export function useOptionsAdminYpReset<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.yp.reset.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.yp.reset.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.yp.reset.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminYpResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.yp.reset.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.yp.reset.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.yp.reset.options>[0] } },
      ) => {
        const { data, error } = await client.admin.yp.reset.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminMetricsVideoKey() {
  return ['admin', '/admin/metrics/video'] as const
}

export function useGetAdminMetricsVideo<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.metrics.video.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.metrics.video.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.metrics.video.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminMetricsVideoKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.admin.metrics.video.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.metrics.video.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminMetricsVideo<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.metrics.video.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.metrics.video.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.metrics.video.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminMetricsVideoKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.admin.metrics.video.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.metrics.video.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsAdminMetricsVideoKey() {
  return ['admin', '/admin/metrics/video', 'OPTIONS'] as const
}

export function useOptionsAdminMetricsVideo<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.metrics.video.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.metrics.video.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.metrics.video.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminMetricsVideoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.metrics.video.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.metrics.video.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.metrics.video.options>[0] } },
      ) => {
        const { data, error } = await client.admin.metrics.video.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminPrometheusKey() {
  return ['admin', '/admin/prometheus'] as const
}

export function useGetAdminPrometheus<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.prometheus.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.prometheus.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.prometheus.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminPrometheusKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.admin.prometheus.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.prometheus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminPrometheus<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.prometheus.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.prometheus.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.prometheus.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminPrometheusKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.admin.prometheus.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.prometheus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAdminPrometheusKey() {
  return ['admin', '/admin/prometheus', 'PUT'] as const
}

export function usePutAdminPrometheus<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.prometheus.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.prometheus.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.admin.prometheus.put>[0]
      options?: Parameters<typeof client.admin.prometheus.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminPrometheusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.prometheus.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.admin.prometheus.put>[0]
        options?: Parameters<typeof client.admin.prometheus.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.admin.prometheus.put>[0]
            options?: Parameters<typeof client.admin.prometheus.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.prometheus.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminPrometheusKey() {
  return ['admin', '/admin/prometheus', 'POST'] as const
}

export function usePostAdminPrometheus<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.prometheus.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.prometheus.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.admin.prometheus.post>[0]
      options?: Parameters<typeof client.admin.prometheus.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminPrometheusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.prometheus.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.admin.prometheus.post>[0]
        options?: Parameters<typeof client.admin.prometheus.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.admin.prometheus.post>[0]
            options?: Parameters<typeof client.admin.prometheus.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.prometheus.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdminPrometheusKey() {
  return ['admin', '/admin/prometheus', 'DELETE'] as const
}

export function useDeleteAdminPrometheus<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.prometheus.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.prometheus.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.admin.prometheus.delete>[0]
      options?: Parameters<typeof client.admin.prometheus.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminPrometheusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.prometheus.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.admin.prometheus.delete>[0]
        options?: Parameters<typeof client.admin.prometheus.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.admin.prometheus.delete>[0]
            options?: Parameters<typeof client.admin.prometheus.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.prometheus.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminPrometheusKey() {
  return ['admin', '/admin/prometheus', 'OPTIONS'] as const
}

export function useOptionsAdminPrometheus<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.prometheus.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.prometheus.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.prometheus.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminPrometheusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.prometheus.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.prometheus.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.prometheus.options>[0] } },
      ) => {
        const { data, error } = await client.admin.prometheus.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminFederationSendKey() {
  return ['admin', '/admin/federation/send', 'POST'] as const
}

export function usePostAdminFederationSend<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.federation.send.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.federation.send.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.federation.send.post>[0]
      options?: Parameters<typeof client.admin.federation.send.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminFederationSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.federation.send.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.federation.send.post>[0]
        options?: Parameters<typeof client.admin.federation.send.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.federation.send.post>[0]
            options?: Parameters<typeof client.admin.federation.send.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.federation.send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAdminFederationSendKey() {
  return ['admin', '/admin/federation/send', 'OPTIONS'] as const
}

export function useOptionsAdminFederationSend<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.federation.send.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.federation.send.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.federation.send.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminFederationSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.federation.send.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.federation.send.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.admin.federation.send.options>[0] } },
      ) => {
        const { data, error } = await client.admin.federation.send.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminFederationActionsKey(
  options?: Parameters<typeof client.admin.federation.actions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/federation/actions', keyArgs] as const
}

export function useGetAdminFederationActions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.federation.actions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.federation.actions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.federation.actions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminFederationActionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.admin.federation.actions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.federation.actions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminFederationActions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.federation.actions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.federation.actions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.federation.actions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminFederationActionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.admin.federation.actions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.federation.actions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsAdminFederationActionsKey() {
  return ['admin', '/admin/federation/actions', 'OPTIONS'] as const
}

export function useOptionsAdminFederationActions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.admin.federation.actions.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.admin.federation.actions.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.admin.federation.actions.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAdminFederationActionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.admin.federation.actions.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.admin.federation.actions.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.admin.federation.actions.options>[0] } },
      ) => {
        const { data, error } = await client.admin.federation.actions.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIntegrationsChatSystemKey() {
  return ['integrations', '/integrations/chat/system', 'POST'] as const
}

export function usePostIntegrationsChatSystem<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.chat.system.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.integrations.chat.system.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.integrations.chat.system.post>[0]
      options?: Parameters<typeof client.integrations.chat.system.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIntegrationsChatSystemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.integrations.chat.system.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.integrations.chat.system.post>[0]
        options?: Parameters<typeof client.integrations.chat.system.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.integrations.chat.system.post>[0]
            options?: Parameters<typeof client.integrations.chat.system.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.integrations.chat.system.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsIntegrationsChatSystemKey() {
  return ['integrations', '/integrations/chat/system', 'OPTIONS'] as const
}

export function useOptionsIntegrationsChatSystem<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integrations.chat.system.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.integrations.chat.system.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.integrations.chat.system.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsIntegrationsChatSystemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.integrations.chat.system.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.integrations.chat.system.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.integrations.chat.system.options>[0] } },
      ) => {
        const { data, error } = await client.integrations.chat.system.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIntegrationsChatSystemClientClientIdKey() {
  return ['integrations', '/integrations/chat/system/client/{clientId}', 'POST'] as const
}

export function usePostIntegrationsChatSystemClientClientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations.chat.system.client>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations.chat.system.client>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations.chat.system.client>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.integrations.chat.system.client>['post']>[0]
        options?: Parameters<ReturnType<typeof client.integrations.chat.system.client>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIntegrationsChatSystemClientClientIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations.chat.system.client>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.integrations.chat.system.client>['post']>[0]
        options?: Parameters<ReturnType<typeof client.integrations.chat.system.client>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.integrations.chat.system.client>['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.integrations.chat.system.client>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.integrations.chat.system
          .client(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsIntegrationsChatSystemClientClientIdKey() {
  return ['integrations', '/integrations/chat/system/client/{clientId}', 'OPTIONS'] as const
}

export function useOptionsIntegrationsChatSystemClientClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.integrations.chat.system.client>['options']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations.chat.system.client>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations.chat.system.client>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        options?: Parameters<
          ReturnType<typeof client.integrations.chat.system.client>['options']
        >[0]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsIntegrationsChatSystemClientClientIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations.chat.system.client>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        options?: Parameters<
          ReturnType<typeof client.integrations.chat.system.client>['options']
        >[0]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<
              ReturnType<typeof client.integrations.chat.system.client>['options']
            >[0]
          }
        },
      ) => {
        const { data, error } = await client.integrations.chat.system
          .client(params)
          .options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIntegrationsChatUserKey() {
  return ['integrations', '/integrations/chat/user', 'POST'] as const
}

export function usePostIntegrationsChatUser<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.chat.user.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.integrations.chat.user.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.integrations.chat.user.post>[0]
      options?: Parameters<typeof client.integrations.chat.user.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIntegrationsChatUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.integrations.chat.user.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.integrations.chat.user.post>[0]
        options?: Parameters<typeof client.integrations.chat.user.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.integrations.chat.user.post>[0]
            options?: Parameters<typeof client.integrations.chat.user.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.integrations.chat.user.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsIntegrationsChatUserKey() {
  return ['integrations', '/integrations/chat/user', 'OPTIONS'] as const
}

export function useOptionsIntegrationsChatUser<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integrations.chat.user.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.integrations.chat.user.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.integrations.chat.user.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsIntegrationsChatUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.integrations.chat.user.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.integrations.chat.user.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.integrations.chat.user.options>[0] } },
      ) => {
        const { data, error } = await client.integrations.chat.user.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIntegrationsChatSendKey() {
  return ['integrations', '/integrations/chat/send', 'POST'] as const
}

export function usePostIntegrationsChatSend<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.chat.send.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.integrations.chat.send.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.integrations.chat.send.post>[0]
      options?: Parameters<typeof client.integrations.chat.send.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIntegrationsChatSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.integrations.chat.send.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.integrations.chat.send.post>[0]
        options?: Parameters<typeof client.integrations.chat.send.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.integrations.chat.send.post>[0]
            options?: Parameters<typeof client.integrations.chat.send.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.integrations.chat.send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsIntegrationsChatSendKey() {
  return ['integrations', '/integrations/chat/send', 'OPTIONS'] as const
}

export function useOptionsIntegrationsChatSend<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integrations.chat.send.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.integrations.chat.send.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.integrations.chat.send.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsIntegrationsChatSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.integrations.chat.send.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.integrations.chat.send.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.integrations.chat.send.options>[0] } },
      ) => {
        const { data, error } = await client.integrations.chat.send.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIntegrationsChatActionKey() {
  return ['integrations', '/integrations/chat/action', 'POST'] as const
}

export function usePostIntegrationsChatAction<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.chat.action.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.integrations.chat.action.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.integrations.chat.action.post>[0]
      options?: Parameters<typeof client.integrations.chat.action.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIntegrationsChatActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.integrations.chat.action.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.integrations.chat.action.post>[0]
        options?: Parameters<typeof client.integrations.chat.action.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.integrations.chat.action.post>[0]
            options?: Parameters<typeof client.integrations.chat.action.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.integrations.chat.action.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsIntegrationsChatActionKey() {
  return ['integrations', '/integrations/chat/action', 'OPTIONS'] as const
}

export function useOptionsIntegrationsChatAction<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integrations.chat.action.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.integrations.chat.action.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.integrations.chat.action.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsIntegrationsChatActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.integrations.chat.action.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.integrations.chat.action.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.integrations.chat.action.options>[0] } },
      ) => {
        const { data, error } = await client.integrations.chat.action.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIntegrationsChatMessagevisibilityKey() {
  return ['integrations', '/integrations/chat/messagevisibility', 'POST'] as const
}

export function usePostIntegrationsChatMessagevisibility<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integrations.chat.messagevisibility.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.integrations.chat.messagevisibility.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.integrations.chat.messagevisibility.post>[0]
      options?: Parameters<typeof client.integrations.chat.messagevisibility.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIntegrationsChatMessagevisibilityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.integrations.chat.messagevisibility.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.integrations.chat.messagevisibility.post>[0]
        options?: Parameters<typeof client.integrations.chat.messagevisibility.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.integrations.chat.messagevisibility.post>[0]
            options?: Parameters<typeof client.integrations.chat.messagevisibility.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.integrations.chat.messagevisibility.post(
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

export function getOptionsIntegrationsChatMessagevisibilityKey() {
  return ['integrations', '/integrations/chat/messagevisibility', 'OPTIONS'] as const
}

export function useOptionsIntegrationsChatMessagevisibility<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integrations.chat.messagevisibility.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.integrations.chat.messagevisibility.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.integrations.chat.messagevisibility.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsIntegrationsChatMessagevisibilityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.integrations.chat.messagevisibility.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.integrations.chat.messagevisibility.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<typeof client.integrations.chat.messagevisibility.options>[0]
          }
        },
      ) => {
        const { data, error } = await client.integrations.chat.messagevisibility.options(
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIntegrationsStatusKey() {
  return ['integrations', '/integrations/status'] as const
}

export function useGetIntegrationsStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.integrations.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.integrations.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIntegrationsStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.integrations.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIntegrationsStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.integrations.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.integrations.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIntegrationsStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.integrations.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIntegrationsStreamtitleKey() {
  return ['integrations', '/integrations/streamtitle', 'POST'] as const
}

export function usePostIntegrationsStreamtitle<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.streamtitle.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.integrations.streamtitle.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.integrations.streamtitle.post>[0]
      options?: Parameters<typeof client.integrations.streamtitle.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIntegrationsStreamtitleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.integrations.streamtitle.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.integrations.streamtitle.post>[0]
        options?: Parameters<typeof client.integrations.streamtitle.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.integrations.streamtitle.post>[0]
            options?: Parameters<typeof client.integrations.streamtitle.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.integrations.streamtitle.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsIntegrationsStreamtitleKey() {
  return ['integrations', '/integrations/streamtitle', 'OPTIONS'] as const
}

export function useOptionsIntegrationsStreamtitle<
  TError = Exclude<
    Awaited<ReturnType<typeof client.integrations.streamtitle.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.integrations.streamtitle.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.integrations.streamtitle.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsIntegrationsStreamtitleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.integrations.streamtitle.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.integrations.streamtitle.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<typeof client.integrations.streamtitle.options>[0] } },
      ) => {
        const { data, error } = await client.integrations.streamtitle.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIntegrationsChatKey() {
  return ['integrations', '/integrations/chat'] as const
}

export function useGetIntegrationsChat<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.chat.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.integrations.chat.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.integrations.chat.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIntegrationsChatKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.integrations.chat.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations.chat.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIntegrationsChat<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.chat.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.integrations.chat.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.integrations.chat.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIntegrationsChatKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.integrations.chat.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations.chat.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsIntegrationsChatKey() {
  return ['integrations', '/integrations/chat', 'OPTIONS'] as const
}

export function useOptionsIntegrationsChat<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.chat.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.integrations.chat.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.integrations.chat.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsIntegrationsChatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.integrations.chat.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.integrations.chat.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.integrations.chat.options>[0] } },
      ) => {
        const { data, error } = await client.integrations.chat.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIntegrationsClientsKey() {
  return ['integrations', '/integrations/clients'] as const
}

export function useGetIntegrationsClients<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.clients.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.integrations.clients.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.integrations.clients.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsClientsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.integrations.clients.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations.clients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIntegrationsClients<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.clients.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.integrations.clients.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.integrations.clients.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsClientsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.integrations.clients.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations.clients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsIntegrationsClientsKey() {
  return ['integrations', '/integrations/clients', 'OPTIONS'] as const
}

export function useOptionsIntegrationsClients<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.clients.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.integrations.clients.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.integrations.clients.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsIntegrationsClientsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.integrations.clients.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.integrations.clients.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.integrations.clients.options>[0] } },
      ) => {
        const { data, error } = await client.integrations.clients.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIntegrationsModerationChatUserUserIdKey(
  params: Parameters<typeof client.integrations.moderation.chat.user>[0],
) {
  return ['integrations', '/integrations/moderation/chat/user/{userId}', params] as const
}

export function useGetIntegrationsModerationChatUserUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.integrations.moderation.chat.user>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations.moderation.chat.user>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations.moderation.chat.user>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.integrations.moderation.chat.user>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsModerationChatUserUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations.moderation.chat.user>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations.moderation.chat
          .user(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIntegrationsModerationChatUserUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.integrations.moderation.chat.user>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations.moderation.chat.user>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations.moderation.chat.user>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.integrations.moderation.chat.user>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsModerationChatUserUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations.moderation.chat.user>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations.moderation.chat
          .user(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetModerationChatUserUserIdKey(
  params: Parameters<typeof client.moderation.chat.user>[0],
  options: Parameters<ReturnType<typeof client.moderation.chat.user>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['moderation', '/moderation/chat/user/{userId}', params, keyArgs] as const
}

export function useGetModerationChatUserUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.moderation.chat.user>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.moderation.chat.user>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.moderation.chat.user>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.moderation.chat.user>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetModerationChatUserUserIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.moderation.chat.user>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.moderation.chat.user(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetModerationChatUserUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.moderation.chat.user>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.moderation.chat.user>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.moderation.chat.user>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.moderation.chat.user>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetModerationChatUserUserIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.moderation.chat.user>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.moderation.chat.user(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAuthIndieauthKey() {
  return ['auth', '/auth/indieauth', 'POST'] as const
}

export function usePostAuthIndieauth<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.indieauth.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.indieauth.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth.indieauth.post>[0]
      options: Parameters<typeof client.auth.indieauth.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthIndieauthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.indieauth.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth.indieauth.post>[0]
        options: Parameters<typeof client.auth.indieauth.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth.indieauth.post>[0]
            options: Parameters<typeof client.auth.indieauth.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.indieauth.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuthIndieauthCallbackKey(
  options: Parameters<typeof client.auth.indieauth.callback.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/indieauth/callback', keyArgs] as const
}

export function useGetAuthIndieauthCallback<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.indieauth.callback.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.auth.indieauth.callback.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.auth.indieauth.callback.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthIndieauthCallbackKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.auth.indieauth.callback.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.indieauth.callback.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthIndieauthCallback<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.indieauth.callback.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.auth.indieauth.callback.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.auth.indieauth.callback.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthIndieauthCallbackKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.auth.indieauth.callback.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.indieauth.callback.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAuthProviderIndieauthKey(
  options: Parameters<typeof client.auth.provider.indieauth.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/provider/indieauth', keyArgs] as const
}

export function useGetAuthProviderIndieauth<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.provider.indieauth.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.auth.provider.indieauth.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.auth.provider.indieauth.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthProviderIndieauthKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.auth.provider.indieauth.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.provider.indieauth.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthProviderIndieauth<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.provider.indieauth.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.auth.provider.indieauth.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.auth.provider.indieauth.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthProviderIndieauthKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.auth.provider.indieauth.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.provider.indieauth.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAuthProviderIndieauthKey() {
  return ['auth', '/auth/provider/indieauth', 'POST'] as const
}

export function usePostAuthProviderIndieauth<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.provider.indieauth.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.auth.provider.indieauth.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth.provider.indieauth.post>[0]
      options?: Parameters<typeof client.auth.provider.indieauth.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthProviderIndieauthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.auth.provider.indieauth.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth.provider.indieauth.post>[0]
        options?: Parameters<typeof client.auth.provider.indieauth.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth.provider.indieauth.post>[0]
            options?: Parameters<typeof client.auth.provider.indieauth.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.provider.indieauth.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthFediverseKey() {
  return ['auth', '/auth/fediverse', 'POST'] as const
}

export function usePostAuthFediverse<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.fediverse.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.fediverse.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth.fediverse.post>[0]
      options: Parameters<typeof client.auth.fediverse.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthFediverseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.fediverse.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth.fediverse.post>[0]
        options: Parameters<typeof client.auth.fediverse.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth.fediverse.post>[0]
            options: Parameters<typeof client.auth.fediverse.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.fediverse.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthFediverseVerifyKey() {
  return ['auth', '/auth/fediverse/verify', 'POST'] as const
}

export function usePostAuthFediverseVerify<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.fediverse.verify.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.fediverse.verify.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth.fediverse.verify.post>[0]
      options?: Parameters<typeof client.auth.fediverse.verify.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthFediverseVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.auth.fediverse.verify.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth.fediverse.verify.post>[0]
        options?: Parameters<typeof client.auth.fediverse.verify.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth.fediverse.verify.post>[0]
            options?: Parameters<typeof client.auth.fediverse.verify.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.fediverse.verify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
